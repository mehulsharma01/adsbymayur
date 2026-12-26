/* Everything that changes per video. Times are seconds in the final video.
   straps: [scene, in, out, y, tilt, 'q' lime question | 'a' dark answer, html]   portal: point the camera dives into, measured on the clip's last frame */
window.V={dur:28.0,
 clips:[{n:162,portal:[667,1480]},{n:110,portal:[539,1087]},{n:123,portal:[945,1405]},{n:158,portal:[492,1182]},{n:144}],
 // which part of each clip plays when: [t0,t1,from,to] with from/to as 0..1 of the clip
 play:[[[0,2.9,1,.3],[2.9,7.0,.3,1]],[[7.3,10.8,0,1]],[[10.9,13.7,0,1]],[[13.8,17.2,0,1]],[[17.3,19.4,0,1]]],
 dives:[[7.0,8.1],[10.8,11.42],[13.72,14.28],[17.2,17.82]], back:[18.95,20.2], loop:[27.3,28.0],
 straps:[
  [0,-1,3.45,315,-4,'q','A cute photo gets the <b>click.</b>'],[0,1.8,3.55,490,-4,'a',"It won't get the <b>sale.</b>"],
  [0,3.62,5.3,330,-4,'a',"Now she's <b>wondering…</b>"],[0,5.42,99,330,3,'q','Will that come <b>undone?</b>'],
  [1,8.12,9.3,400,4,'a','Show the <b>buckle.</b>'],[1,9.36,99,400,-3,'q','Does it work on a <b>real walk?</b>'],
  [2,11.25,12.34,700,-4,'a','Show the <b>walk.</b>'],[2,12.4,99,700,3,'q','Will he <b>hate</b><span>wearing it?</span>'],
  [3,14.05,15.3,1440,4,'a','Show a <b>happy dog.</b>'],[3,15.4,99,1440,-3,'q','What do I <b>actually get?</b>'],
  [4,17.56,99,400,-4,'a','Show the <b>whole set.</b>'],
  ['b',21.3,23.25,1385,-3,'a sm','Every shot answers a <b>question.</b>'],['b',23.35,25.05,1385,3,'q','Which one is <b>missing?</b>'],['b',25.12,99,1370,-3,'q big','Comment <b>SHOTS</b>']],
 rings:[[0,5.6,667,1480],[1,9.6,539,1087],[2,12.6,945,1405],[3,15.8,492,1182]],
 tags:[[17.95,700,1330,'Harness'],[18.2,360,1420,'Leash'],[18.45,110,1690,'Treat pouch']],
 board:{head:'One product.<b>Five shots.</b>',names:['The hook','Detail','In use','Feeling','Full set'],send:"I'll send you the shot list"}
};
