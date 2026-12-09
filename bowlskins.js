/* AG Bowling: the balls sold in the shop.
   Every ball is a picture wrapped round the sphere (made here, no images). bowling.html puts it on the 3D ball;
   the main shop (index.html) shows a small round preview. Balls only change the look, never the game. */
(function(){
var T4=function(a,b,c,d){return[a,b,c,d]};
var mix=function(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
function marble(c1,c2,c3,f){f=f||1;return function(x,y,z){
  var t=.5+.5*Math.sin(f*(x*4+Math.sin(y*5+z*3)*2.4+Math.sin(z*7+x*2)*.9));
  var t2=.5+.5*Math.sin(f*(y*9+x*3+t*3+Math.sin(z*11)));
  return mix(mix(c1,c2,t*t),c3,Math.pow(t2,6)*.8)}}
function hash(x,y){var h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}
// equirect picture of a ball: W x H, fn(x,y,z) gives the colour of each point, paint() draws on top
function sphereCanvas(W,H,fn,paint){var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d"),img=g.createImageData(W,H),d=img.data;
  for(var y=0;y<H;y++){var v=y/H*Math.PI,sv=Math.sin(v),cv=Math.cos(v);
    for(var x=0;x<W;x++){var u=x/W*Math.PI*2,col=fn(sv*Math.cos(u),cv,sv*Math.sin(u),x/W,y/H),k=(y*W+x)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255}}
  g.putImageData(img,0,0);if(paint)paint(g,W,H);holes(g,W,H);return c}
function holes(g,W,H){var s=W/512;[[.5,.15,9],[.465,.235,8],[.535,.235,8]].forEach(function(h){var r=h[2]*s,X=h[0]*W,Y=h[1]*H,grd=g.createRadialGradient(X,Y,1,X,Y,r*2);
  grd.addColorStop(0,"#000");grd.addColorStop(.6,"#050505");grd.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=grd;g.beginPath();g.ellipse(X,Y,r*2.1,r,0,0,Math.PI*2);g.fill()})}
function neonText(g,txt,x,y,size,col,w){g.font="italic 900 "+size+"px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";
  g.shadowColor=col;g.shadowBlur=size*.35;g.fillStyle=col;g.fillText(txt,x,y);g.shadowBlur=0;if(w){g.fillStyle=w;g.fillText(txt,x,y)}}

var BALLS={
 bb_pink:{price:0,name:T4("مرواریا پەمبەیی","مرواری پەمەیی","اللؤلؤ الوردي","Pink Pearl"),metal:.1,rough:.1,emi:0,fn:marble([255,40,160],[255,175,225],[120,0,90])},
 bb_ruby:{price:150,name:T4("یاقووتا سۆر","یاقووتی سوور","الياقوت الأحمر","Ruby"),metal:.05,rough:.08,emi:0,fn:marble([150,0,20],[230,40,60],[30,0,5],1.6)},
 bb_ice:{price:300,name:T4("قەشا ❄️","سەهۆڵ ❄️","الجليد ❄️","Ice ❄️"),metal:.1,rough:.06,emi:.15,fn:marble([120,200,255],[240,252,255],[20,90,170],1.3)},
 bb_melon:{price:300,name:T4("شووتی 🍉","شووتی 🍉","البطيخ 🍉","Watermelon 🍉"),metal:0,rough:.15,emi:0,fn:function(x,y,z){var s=Math.sin(Math.atan2(z,x)*9+Math.sin(y*6)*1.4);return s>.35?[20,95,35]:s>-.2?[60,160,60]:[120,200,90]}},
 bb_gold:{price:400,rare:1,name:T4("زێڕ 🥇","زێڕ 🥇","الذهب 🥇","Gold Rush 🥇"),metal:.9,rough:.2,emi:0,fn:marble([230,160,30],[255,232,140],[120,60,5],1.4)},
 bb_lava:{price:500,rare:1,name:T4("ئاگرپژێن 🌋","گڕکان 🌋","الحمم 🌋","Lava 🌋"),metal:.1,rough:.3,emi:.9,fn:function(x,y,z){var t=Math.abs(Math.sin(x*7+Math.sin(y*9+z*4)*2)+Math.sin(z*8+y*3));return t<.25?[255,140+t*400,20]:t<.5?[150,30,5]:[22,10,8]}},
 bb_galaxy:{price:600,rare:1,name:T4("گەلەستێرک 🌌","گەلەئەستێرە 🌌","المجرة 🌌","Galaxy 🌌"),metal:.2,rough:.1,emi:.7,fn:function(x,y,z,u,v){var c=marble([20,6,50],[90,20,140],[10,120,200],1.2)(x,y,z);var h=hash(Math.floor(u*400),Math.floor(v*200));return h>.985?[255,255,255]:c}},
 bb_neon:{price:800,rare:1,name:T4("نیۆن ⚡","نیۆن ⚡","نيون ⚡","Neon Chevron ⚡"),metal:.2,rough:.12,emi:.9,fn:function(){return[14,10,40]},
  paint:function(g,W,H){var s=W/512;g.lineWidth=7*s;g.lineJoin="round";for(var row=0;row<3;row++)for(var i=0;i<9;i++){var x=(i*512/9+row*20)*s,y=(70+row*58)*s;
   g.strokeStyle=(i+row)%2?"#ff2fb0":"#28e8ff";g.shadowColor=g.strokeStyle;g.shadowBlur=12*s;g.beginPath();g.moveTo(x,y-18*s);g.lineTo(x+20*s,y);g.lineTo(x,y+18*s);g.stroke()}g.shadowBlur=0}},
 bb_krd:{price:1000,rare:1,name:T4("کوردستان ☀️","کوردستان ☀️","كردستان ☀️","Kurdistan ☀️"),metal:.05,rough:.1,emi:0,fn:function(x,y){return y>.33?[227,38,43]:y>-.33?[250,250,250]:[42,157,63]}},
  // the sun is drawn twice round the ball, so it shows from both sides
 bb_ag:{price:1500,rare:1,name:T4("AG 👑","AG 👑","AG 👑","AG 👑"),metal:.85,rough:.18,emi:.25,fn:function(x,y,z){var t=.5+.5*Math.sin(x*3+y*4+z*2);return mix([12,10,8],[40,32,18],t*t)},
  paint:function(g,W,H){var s=W/512;g.strokeStyle="#ffd54f";g.lineWidth=5*s;g.shadowColor="#ffd54f";g.shadowBlur=10*s;g.beginPath();g.moveTo(0,H*.62);g.lineTo(W,H*.62);g.stroke();
   g.beginPath();g.moveTo(0,H*.38);g.lineTo(W,H*.38);g.stroke();g.shadowBlur=0;[0,.5,1].forEach(function(cx){neonText(g,"AG",W*cx,H*.5,70*s,"#ffd54f","#fff3c4")})}}
};
// Kurdistan: a yellow sun on the white band
BALLS.bb_krd.paint=function(g,W,H){[0,.5,1].forEach(function(cx){var X=W*cx,Y=H*.5,r=H*.11;g.fillStyle="#f6c700";g.beginPath();
  for(var i=0;i<42;i++){var a=i/42*Math.PI*2,rr=i%2?r*.62:r;g.lineTo(X+Math.cos(a)*rr*2,Y+Math.sin(a)*rr)}g.fill()})};

var CACHE={};
function ballOf(k){return BALLS[k]||BALLS.bb_pink}
function tex(k,W,H){W=W||512;H=H||256;var key=k+W;if(!CACHE[key]){var b=ballOf(k);CACHE[key]=sphereCanvas(W,H,b.fn,b.paint)}return CACHE[key]}
// a round picture of the ball for the shop and the menu (the finger holes face you a little from above)
function preview(k,size){size=size||90;var src=tex(k,256,128),sg=src.getContext("2d").getImageData(0,0,256,128).data;
  var c=document.createElement("canvas"),d=Math.min(2,window.devicePixelRatio||1),S=Math.round(size*d);c.width=S;c.height=S;c.style.cssText="width:"+size+"px;height:"+size+"px;display:block;margin:0 auto";
  var g=c.getContext("2d"),img=g.createImageData(S,S),o=img.data,R=S/2-2*d,tilt=.5,ct=Math.cos(tilt),st=Math.sin(tilt),b=ballOf(k);
  for(var py=0;py<S;py++)for(var px=0;px<S;px++){var sx=(px-S/2)/R,sy=(S/2-py)/R,q=sx*sx+sy*sy;if(q>1)continue;var sz=Math.sqrt(1-q);
    // view -> ball: tip the ball towards the viewer, then turn so the holes (u = .5) face front
    var Y=sy*ct+sz*st,F=-sy*st+sz*ct,X=-F,Z=-sx;var v=Math.acos(Math.max(-1,Math.min(1,Y))),u=Math.atan2(Z,X);if(u<0)u+=Math.PI*2;
    var tx=Math.min(255,Math.floor(u/(Math.PI*2)*256)),ty=Math.min(127,Math.floor(v/Math.PI*128)),i=(ty*256+tx)*4;
    var light=.45+.55*Math.max(0,sx*-.4+sy*.5+sz*.75),spec=Math.pow(Math.max(0,sx*-.35+sy*.45+sz*.82),40)*(1-b.rough)*1.6,j=(py*S+px)*4,edge=Math.min(1,(1-Math.sqrt(q))*R/1.5);
    o[j]=Math.min(255,sg[i]*light+255*spec);o[j+1]=Math.min(255,sg[i+1]*light+255*spec);o[j+2]=Math.min(255,sg[i+2]*light+255*spec);o[j+3]=255*edge}
  g.putImageData(img,0,0);return c}
window.BWSK={balls:BALLS,get:ballOf,tex:tex,preview:preview};
if(!window.AG||!AG.addPack)return;
AG.addPack({type:"bwball",def:"bb_pink",items:BALLS,
  title:T4("🎳 تەپێن بۆلینگێ","🎳 تۆپی بۆلینگ","🎳 كرات البولينغ","🎳 Bowling balls"),
  desc:T4("تەپا تە ل یاریا AG Bowling: زێڕ، گەلەستێرک، نیۆن، کوردستان و تەپا AG 👑. هەڤڕکێ تە ژی دبینیت! (تەپ ب تنێ شێوەیە، یاریێ ناگوهۆڕیت)",
   "تۆپەکەت لە یاری AG Bowling. بەرامبەرەکەت دەیبینێت!","كرتك في لعبة AG Bowling: ذهب، مجرة، نيون، كردستان وكرة AG 👑. خصمك يراها أيضاً!","Your ball in AG Bowling: gold, galaxy, neon, Kurdistan and the AG ball 👑. Your opponent sees it too!"),
  preview:function(k){return preview(k,84)}});
})();
