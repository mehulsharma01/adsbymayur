"""score.py <pkg.json> <out.wav> [style]
Composes a beat-locked backing track from the video's beat grid:
every scene cut is a downbeat with an impact, the beat before each cut drops out into a riser,
and every graphic entrance gets a bell/pluck accent on the grid."""
import sys, json, numpy as np
SR = 48000
P = json.load(open(sys.argv[1])); OUT = sys.argv[2]
STYLE = sys.argv[3] if len(sys.argv) > 3 else 'a'
DUR = P['dur'] + 0.6
N = int(DUR * SR)
rng = np.random.default_rng(7)

def buf(): return np.zeros((2, N), np.float32)
def put(dst, sig, t, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= N: return
    if sig.ndim == 1: sig = np.vstack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))])
    j = min(N, i + sig.shape[1]); s0 = max(0, -i)
    dst[:, max(0, i):j] += g * sig[:, s0:j - i]

def fft_filter(x, lo=None, hi=None):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); m = np.ones_like(f)
    if lo: m *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4)
    if hi: m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x)).astype(np.float32)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def midi(n): return 440 * 2 ** ((n - 69) / 12)

# ---------- instruments ----------
def kick(v=1.0):
    t = tt(0.45); f = 48 + 120 * np.exp(-t / 0.028); ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t / 0.26) + 0.25 * fft_filter(noise(0.45), 1500, 7000) * np.exp(-t / 0.004)
    return np.tanh(1.6 * s) * 0.9 * v
def clap(v=1.0):
    d = 0.45; t = tt(d); out = np.zeros(len(t), np.float32); nz = fft_filter(noise(d), 900, 4200)
    for k, o in enumerate([0, 0.009, 0.019]):
        i = int(o * SR); e = np.zeros(len(t)); e[i:] = np.exp(-(t[:len(t) - i]) / (0.010 if k < 2 else 0.13)); out += nz * e
    return out * 0.55 * v
def snare(v=1.0):
    t = tt(0.25); s = fft_filter(noise(0.25), 700, 8000) * np.exp(-t / 0.06) * 0.6 + np.sin(2 * np.pi * 185 * t) * np.exp(-t / 0.05) * 0.5
    return s * v
def hat(v=1.0, open_=False):
    d = 0.3 if open_ else 0.06; t = tt(d)
    return fft_filter(noise(d), 7000, 16000) * np.exp(-t / (0.09 if open_ else 0.013)) * 0.35 * v
def bass808(f, d, v=1.0):
    t = tt(d); amp = np.minimum(1, t / 0.005) * np.exp(-t / 1.4); rel = np.clip((d - t) / 0.03, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.5 * np.exp(-t / 0.02))) / SR
    return np.tanh(1.8 * (np.sin(ph) + 0.18 * np.sin(2 * ph))) * amp * rel * 0.55 * v
def pluck(f, d=0.5, v=1.0, bright=1.0):
    t = tt(d); s = np.zeros(len(t))
    for n in range(1, 10): s += np.sin(2 * np.pi * f * n * t + n) / n * np.exp(-t * (2.5 + n * 3.2 / bright))
    return (s * np.minimum(1, t / 0.003) * 0.32 * v).astype(np.float32)
def bell(f, d=1.6, v=1.0):
    t = tt(d); idx = 2.2 * np.exp(-t / 0.25)
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 3.5 * t)) * np.exp(-t / 0.55)
    s += 0.35 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.25)
    return (s * np.minimum(1, t / 0.002) * 0.22 * v).astype(np.float32)
def pad(fs, d, v=1.0):
    t = tt(d); s = np.zeros(len(t))
    for f in fs:
        for det in (-0.12, 0.0, 0.11):
            ff = f * 2 ** (det / 12); s += np.sin(2 * np.pi * ff * t + rng.random() * 6) + 0.3 * np.sin(4 * np.pi * ff * t)
    env = np.minimum(1, t / 0.25) * np.clip((d - t) / 0.3, 0, 1)
    return fft_filter((s * env).astype(np.float32), None, 2400) * 0.05 * v
def riser(d):
    t = tt(d); x = t / d
    nz = noise(d); lo = fft_filter(nz, 300, 2000); hi = fft_filter(nz, 2500, 12000)
    s = (lo * (1 - x) + hi * x) * (x ** 2.2) * 0.5
    sw = np.sin(2 * np.pi * np.cumsum(300 + 1500 * x ** 2) / SR) * (x ** 3) * 0.06
    return (s + sw).astype(np.float32)
def revcym(d):
    t = tt(d); s = fft_filter(noise(d), 4000, 15000) * np.exp(-t / 0.35)
    return s[::-1].copy() * 0.4
def impact():
    t = tt(1.8); f = 32 + 40 * np.exp(-t / 0.08)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.55) * 0.9
    crash = fft_filter(noise(1.8), 3500, 14000) * np.exp(-t / 0.55) * 0.22
    return np.tanh(1.4 * boom) + crash

def impact_soft():
    t = tt(0.9); f = 38 + 50 * np.exp(-t / 0.06)
    return (np.tanh(1.3 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.28)) * 0.8).astype(np.float32)
# ---------- harmony: A minor, i–VI–III–VII ----------
PROG = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])]  # bass midi, chord midi
SCALE = [69, 72, 74, 76, 79, 81, 84]  # A minor pentatonic upper

drums, bass, keys, fx, send = buf(), buf(), buf(), buf(), buf()
beats = P['beats']; secs = P['secs']; cuts = P['cuts']; acc = P['acc']
last_sec = len(secs) - 1
# bar index across the whole video (each section starts a new bar)
bar_of = {}; bar = 0
for s in secs:
    for j in range(s['k']):
        if j % 4 == 0 and not (j == 0 and s['i'] == 0 and bar == 0 and False): pass
    for j in range(s['k']):
        bar_of[(s['i'], j)] = bar + j // 4
    bar += (s['k'] + 3) // 4

kick_times = []
for s in secs:
    i, a, bl, k = s['i'], s['a'], s['bl'], s['k']
    is_last = i == last_sec
    for j in range(k):
        bt = a + j * bl
        if bt > P['dur'] + 0.2: break
        pre_cut = (not is_last) and j == k - 1         # last beat before a cut: drop out
        b16 = bl / 4; sw = b16 * 0.12
        pos = j % 4; barj = bar_of[(i, j)]; chord = PROG[barj % 4]
        intro = i == 0 and j < 2
        outro = is_last and j >= 12
        if pre_cut:
            if STYLE != 'fx': put(fx, revcym(bl), bt, 0.9); put(fx, riser(bl), bt, 0.55)
            put(drums, snare(0.5), bt, 0.7); put(drums, snare(0.6), bt + b16 * 2, 0.7)
            continue
        # kick: 1 and the "a" of 2 / 3 depending on beat in bar
        if pos == 0: put(drums, kick(1.0), bt); kick_times.append(bt)
        if pos == 1 and not intro: put(drums, kick(0.7), bt + b16 * 2 + sw); kick_times.append(bt + b16 * 2)
        if pos == 2 and not outro: put(drums, kick(0.85), bt + b16 * 2 + sw); kick_times.append(bt + b16 * 2)
        # clap on 2 and 4
        if pos in (1, 3) and not intro:
            put(drums, clap(0.9), bt); put(send, clap(0.9), bt, 0.25)
        # hats: 8ths, 16th roll on the last beat of every 2nd bar
        if not outro:
            put(drums, hat(0.8), bt, pan=0.15); put(drums, hat(0.55), bt + b16 * 2 + sw, pan=0.15)
            if pos == 3 and barj % 2 == 1:
                for r in range(4): put(drums, hat(0.4 + 0.1 * r), bt + r * b16, pan=-0.1)
            if pos == 1 and (barj % 2 == 0): put(drums, hat(0.4, True), bt + b16 * 2 + sw, pan=-0.2)
        # 808 on bar start and the "and" of 3
        if pos == 0 and not (is_last and j < 4):
            put(bass, bass808(midi(chord[0] - 12), min(bl * 2.4, 1.6)), bt)
        if pos == 2 and not (is_last and j < 4):
            put(bass, bass808(midi(chord[0] - 12 + (7 if barj % 2 else 0)), bl * 1.3, 0.8), bt + b16 * 2 + sw)
        # pluck chord rhythm (syncopated)
        for o in ([0, 3] if pos % 2 == 0 else [2]):
            for n_, f in enumerate(chord[1]):
                put(keys, pluck(midi(f), 0.45, 0.55, 1.0), bt + o * b16 + (sw if o % 2 else 0) + n_ * 0.004, pan=(n_ - 1) * 0.35)
                put(send, pluck(midi(f), 0.45, 0.55), bt + o * b16, 0.18)
        if pos == 0:
            put(keys, pad([midi(f) for f in chord[1]], bl * 4), bt, 1.0 if (i == 0 or is_last) else 0.6)
    # impact on each cut
    if i > 0: put(fx, impact_soft() if STYLE == 'fx' else impact(), a, 0.8); put(send, impact(), a, 0.15)
put(fx, impact_soft() if STYLE == 'fx' else impact(), 0.0, 0.7)

# accents: a bell note on every graphic entrance (already snapped to the grid)
last = -1; step = 0
for t in acc:
    if t - last < 0.22 or t > P['dur']: continue
    # chord at that time
    bi = max([k for k, b in enumerate(beats) if b['t'] <= t + 1e-3] or [0]); b = beats[bi]
    ch = PROG[bar_of[(b['sec'], b['j'])] % 4][1]
    cand = [n for n in SCALE if (n % 12) in [c % 12 for c in ch]] or SCALE
    note = cand[step % len(cand)] + (12 if step % 5 == 4 else 0); step += 1
    put(keys, bell(midi(note), 1.4, 0.8), t, pan=0.25 * np.sin(step)); put(send, bell(midi(note), 1.4, 0.8), t, 0.35)
    last = t

# sidechain: bass and keys duck under each kick
env = np.ones(N, np.float32)
for kt in kick_times:
    i = int(kt * SR); L = int(0.22 * SR); seg = 1 - 0.55 * np.exp(-np.arange(L) / SR / 0.07)
    j = min(N, i + L); env[i:j] = np.minimum(env[i:j], seg[:j - i])
bass *= env; keys *= (0.5 + 0.5 * env)

# reverb on the send
ir_t = tt(1.8); ir = np.vstack([fft_filter(noise(1.8), 200, 6000) * np.exp(-ir_t / 0.38) for _ in range(2)])
ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
M = 1 << int(np.ceil(np.log2(N + ir.shape[1])))
wet = np.vstack([np.fft.irfft(np.fft.rfft(send[c], M) * np.fft.rfft(ir[c], M), M)[:N] for c in range(2)]).astype(np.float32)

mix = drums * 1.0 + bass * 0.9 + keys * 0.8 + fx * 0.7 + wet * 0.5
if STYLE == 'fx': mix = fx * 0.7
mix = np.tanh(mix * 1.2) / 1.2
# end: fade over the last 0.6s
fo = int(0.8 * SR); mix[:, -fo:] *= np.linspace(1, 0, fo)
if STYLE != 'fx': mix /= np.abs(mix).max() + 1e-9; mix *= 0.89
else: mix = np.clip(mix * 0.6, -0.95, 0.95)
import wave
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype('<i2').tobytes())
print('ok', OUT, round(DUR, 2), 'kicks', len(kick_times), 'acc', len(acc))
