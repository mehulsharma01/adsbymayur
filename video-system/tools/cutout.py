import onnxruntime as o,numpy as np,sys
from PIL import Image
so=o.SessionOptions();so.intra_op_num_threads=4
s=o.InferenceSession('model/isnet.onnx',so,providers=['CPUExecutionProvider']);i=s.get_inputs()[0]
print(i.type,i.shape)
for a in sys.argv[1:]:
    src,dst=a.split('=>');im=Image.open(src).convert('RGB')
    x=np.asarray(im.resize((1024,1024),3),np.float32)/255;x=(x-.5)/1.0
    x=x.transpose(2,0,1)[None].astype(np.float16 if '16' in i.type else np.float32)
    y=s.run(None,{i.name:x})[0][0,0].astype(np.float32);y=(y-y.min())/(y.max()-y.min())
    m=Image.fromarray((y*255).astype('uint8')).resize(im.size,3);im.putalpha(m);im.save(dst);print(dst,im.size)
