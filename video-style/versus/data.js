/* Everything that changes per video. Swap this, the images and the voice for a new "X vs Y" reel. */
window.V={
 A:{word:'Discount',note:'cuts price',icon:'tag'}, B:{word:'Reason',note:'says why',icon:'bulb'},
 title:'Discount <em>vs</em><br>Reason ads', pill:'One <b>cuts the price</b>. One <b>says why</b>.',
 pairs:[
  {chip:'Sunscreen',t:'Gel',i:'Sunscreen',a:['a1','Price','Gel sunscreen','₹299'],b:['b1','Demo','Gel sunscreen','No smudge']},
  {chip:'Acne',t:'Breakout',i:'Serum',a:['a2','Price','Breakout serum','$14.74 each'],b:['b2','Results','Breakout serum','Week 1 to 4']},
  {chip:'Routine',t:'Skincare',i:'Kits',a:['a3','Markdown','3-step kit','$57 to $48'],b:['b3','Routine','Morning routine','Shown in use',60]},
  {chip:'Serums',t:'Dark',i:'Spots',a:['a4','% off','All combos','Up to 35% off'],b:['b4','Problem','Dark spot serum','Names the spot']},
  {chip:'Firming',t:'Firming',i:'Skincare',a:['a5','Deal','Collagen cream','Under $10'],b:['b5','Test','Exosome serum','Tried on camera',60]},
  {chip:'Glow',t:'Pollution',i:'Serums',a:['a6','% off','Whole site','Min 25% off'],b:['b6','Moment','Glow serums','Traffic on skin']}],
 end:['Give a reason','before a discount.'], ask:'Want a fill-in script for this?', key:'REASON', send:"and I'll send the kit.",
 fan:['b1','b5','b2','b4','b3'], src:'Real ads · Meta Ad Library via Motion · Oct 2026'
};
