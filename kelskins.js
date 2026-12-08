/* Kêl û bêlanê: the throwing stones sold in the shop.
   kel.html builds the 3D stone and uses its strength from window.KELSK; the main shop (index.html) shows them as a pack.
   phys: r = how close the stone must pass to knock a kêl, keep = how much speed it keeps after knocking one while rolling,
         air = its rolling speed after knocking one straight from the air, aim = it shows where it will land while you aim.
   snd: the sound when it hits a kêl (stone, glass or metal). */
(function(){
var T4=function(a,b,c,d){return[a,b,c,d]};
var PLAIN={r:16,keep:.4,air:60};
var STONES={
 ks_plain:{price:0,name:T4("بەرێ ئاسایی","بەردی ئاسایی","الحجر العادي","Plain stone"),look:{kind:"rock",c:"#e9e1cf"},snd:"stone",phys:PLAIN},
 ks_river:{price:150,name:T4("بەرێ ڕووباری 🏞","بەردی ڕووبار 🏞","حجر النهر 🏞","River stone 🏞"),look:{kind:"pebble",c:"#8d9aa3"},snd:"stone",phys:PLAIN},
 ks_mblue:{price:300,name:T4("بتلا شیشەیی شین 🔵","تەلەی شووشەی شین 🔵","كلة زجاجية زرقاء 🔵","Blue glass marble 🔵"),look:{kind:"marble",c:"#7fd3ff",s:"#1565c0"},snd:"glass",phys:PLAIN},
 ks_mred:{price:300,name:T4("بتلا شیشەیی سۆر 🔴","تەلەی شووشەی سوور 🔴","كلة زجاجية حمراء 🔴","Red glass marble 🔴"),look:{kind:"marble",c:"#ffb3b3",s:"#d32f2f"},snd:"glass",phys:PLAIN},
 ks_mgreen:{price:300,name:T4("بتلا شیشەیی کەسک 🟢","تەلەی شووشەی سەوز 🟢","كلة زجاجية خضراء 🟢","Green glass marble 🟢"),look:{kind:"marble",c:"#c8f7c5",s:"#2e7d32"},snd:"glass",phys:PLAIN},
 ks_mkrd:{price:600,rare:1,name:T4("بتلا کوردستانێ ☀️","تەلەی کوردستان ☀️","كلة كردستان ☀️","Kurdistan marble ☀️"),look:{kind:"marble",c:"#ffffff",s:"krd"},snd:"glass",phys:PLAIN},
 ks_mrain:{price:600,rare:1,name:T4("بتلا کەسکەسۆر 🌈","تەلەی کەسکەسۆر 🌈","كلة قوس قزح 🌈","Rainbow marble 🌈"),look:{kind:"marble",c:"#ffffff",s:"rainbow"},snd:"glass",phys:PLAIN},
 ks_gold:{price:800,rare:1,name:T4("بەرێ زێڕی 🥇","بەردی زێڕ 🥇","الحجر الذهبي 🥇","Golden stone 🥇"),look:{kind:"gold",c:"#ffc94a"},snd:"metal",phys:PLAIN},
 ks_crystal:{price:1200,rare:1,name:T4("کریستال 💎","کریستاڵ 💎","الكريستال 💎","Crystal 💎"),look:{kind:"crystal",c:"#7ff3ff"},snd:"glass",phys:PLAIN},
 ks_heavy:{price:1500,rare:1,name:T4("بەرێ گران 💪","بەردی قورس 💪","الحجر الثقيل 💪","Heavy stone 💪"),look:{kind:"basalt",c:"#4a4a4f"},snd:"stone",phys:{r:18,keep:.6,air:85},power:2},
 ks_iron:{price:3000,rare:1,name:T4("گوللەیا ئاسنی 💪💪","گوللەی ئاسن 💪💪","الكرة الحديدية 💪💪","Iron ball 💪💪"),look:{kind:"iron",c:"#8a9099"},snd:"metal",phys:{r:19.5,keep:.75,air:110},power:3},
 ks_aim:{price:5000,rare:1,name:T4("بەرێ نیشانکەر 🎯","بەردی نیشانکەر 🎯","حجر التصويب 🎯","Aiming stone 🎯"),look:{kind:"aim",c:"#e53935"},snd:"stone",phys:{r:16,keep:.4,air:60,aim:true},power:1}
};
var DESC={
 ks_heavy:T4("💪 کێلان ب ساناهی تر دئێخیت و پشتی ئێخستنێ پتر دچیت.","💪 ئاسانتر کێڵ دەخات و دوای خستن زیاتر دەڕوات.","💪 يُسقط الأحجار بسهولة أكبر ويستمر أبعد بعد الإصابة.","💪 Knocks kêls more easily and rolls on further."),
 ks_iron:T4("💪💪 بهێزترین بەر: دشێت ب ئێک هاڤێژتنێ دوو یان سێ کێلان بێخیت.","💪💪 بەهێزترین بەرد.","💪💪 أقوى حجر: قد يُسقط حجرين أو ثلاثة برمية واحدة.","💪💪 The strongest: can knock two or three kêls in one throw."),
 ks_aim:T4("🎯 دەمێ تو نیشانێ دگری، ڕێکا بەری و جهێ کەفتنا وێ دیار دبیت.","🎯 کاتی نیشانە دەگریت، ڕێگای بەرد و شوێنی کەوتنی دەردەکەوێت.","🎯 أثناء التصويب ترى مسار الحجر ومكان سقوطه.","🎯 While aiming you see the stone's path and where it lands.")
};
function look(k){return STONES[k]||STONES.ks_plain}
// ---------- shop pictures (2D) ----------
function cvs(w,h,fn){var c=document.createElement("canvas"),d=Math.min(2,window.devicePixelRatio||1);c.width=w*d;c.height=h*d;c.style.cssText="width:"+w+"px;height:"+h+"px;max-width:100%;display:block;margin:0 auto";var x=c.getContext("2d");x.scale(d,d);fn(x);return c}
function rg(x,X,Y,r,cols){var g=x.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);cols.forEach(function(c,i){g.addColorStop(i/(cols.length-1),c)});return g}
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;var m=function(v){return Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))};return"rgb("+m(r)+","+m(g)+","+m(b)+")"}
function rock(x,X,Y,r,c,n,seed){x.beginPath();for(var i=0;i<n;i++){var a=i/n*Math.PI*2,rr=r*(.82+((Math.sin(i*12.9898+seed)*43758.5453)%1+1)%1*.22);x.lineTo(X+Math.cos(a)*rr,Y+Math.sin(a)*rr*.9)}x.closePath();x.fillStyle=rg(x,X,Y,r,[shade(c,.35),c,shade(c,-.45)]);x.fill()}
function shine(x,X,Y,r,a){x.globalAlpha=a||.6;x.fillStyle="#fff";x.beginPath();x.ellipse(X-r*.35,Y-r*.42,r*.26,r*.13,-.6,0,7);x.fill();x.globalAlpha=1}
function draw(x,k,X,Y,r){var L=look(k).look,c=L.c;
 x.fillStyle="rgba(0,0,0,.22)";x.beginPath();x.ellipse(X+r*.15,Y+r*.92,r*.9,r*.25,0,0,7);x.fill();
 if(L.kind==="marble"){
  x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();x.fillStyle=rg(x,X,Y,r,["#ffffff",c,shade(c,-.35)]);x.fill();
  if(L.s==="rainbow"){for(var i=0;i<6;i++){x.strokeStyle="hsl("+i*60+",95%,55%)";x.lineWidth=r*.16;x.beginPath();x.arc(X+r*.1,Y,r*(.25+i*.1),i,i+2.2);x.stroke()}}
  else if(L.s==="krd"){x.fillStyle="#e3262b";x.fillRect(X-r,Y-r,r*2,r*.67);x.fillStyle="#fff";x.fillRect(X-r,Y-r*.33,r*2,r*.66);x.fillStyle="#2a9d3f";x.fillRect(X-r,Y+r*.33,r*2,r*.67);
   x.fillStyle="#f6c700";x.beginPath();for(var j=0;j<42;j++){var a=j/42*Math.PI*2,rr=j%2?r*.17:r*.27;x.lineTo(X+Math.cos(a)*rr,Y+Math.sin(a)*rr)}x.fill();x.globalAlpha=.35;x.fillStyle="#fff";x.fillRect(X-r,Y-r,r*2,r*2);x.globalAlpha=1}
  else{x.strokeStyle=L.s;x.lineWidth=r*.28;x.lineCap="round";x.beginPath();x.moveTo(X-r*.6,Y+r*.3);x.bezierCurveTo(X-r*.2,Y-r*.6,X+r*.2,Y+r*.6,X+r*.6,Y-r*.3);x.stroke()}
  x.restore();x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=1.5;x.beginPath();x.arc(X,Y,r,0,7);x.stroke();shine(x,X,Y,r,.85);return}
 if(L.kind==="crystal"){x.save();x.shadowColor=c;x.shadowBlur=r*.8;x.fillStyle=rg(x,X,Y,r,["#ffffff",c,"#1b8fa8"]);x.beginPath();x.moveTo(X,Y-r*1.1);x.lineTo(X+r*.8,Y);x.lineTo(X,Y+r*1.05);x.lineTo(X-r*.8,Y);x.closePath();x.fill();x.restore();
  x.strokeStyle="rgba(255,255,255,.7)";x.lineWidth=1.2;x.beginPath();x.moveTo(X,Y-r*1.1);x.lineTo(X,Y+r*1.05);x.moveTo(X-r*.8,Y);x.lineTo(X+r*.8,Y);x.stroke();return}
 if(L.kind==="gold"||L.kind==="iron"){x.fillStyle=rg(x,X,Y,r,L.kind==="gold"?["#fff6c2",c,"#7a5200"]:["#ffffff",c,"#2f3338"]);x.beginPath();x.arc(X,Y,r,0,7);x.fill();
  if(L.kind==="iron"){x.fillStyle="rgba(150,80,30,.35)";for(var q=0;q<5;q++){x.beginPath();x.arc(X+Math.cos(q*2.1)*r*.5,Y+Math.sin(q*2.1)*r*.45,r*.12,0,7);x.fill()}}shine(x,X,Y,r,.8);return}
 if(L.kind==="aim"){rock(x,X,Y,r,"#e9e1cf",11,3);x.strokeStyle=c;x.lineWidth=r*.2;x.beginPath();x.arc(X,Y,r*.62,0,7);x.stroke();x.lineWidth=r*.1;x.beginPath();x.moveTo(X-r*.95,Y);x.lineTo(X+r*.95,Y);x.moveTo(X,Y-r*.95);x.lineTo(X,Y+r*.95);x.stroke();x.fillStyle=c;x.beginPath();x.arc(X,Y,r*.14,0,7);x.fill();return}
 if(L.kind==="pebble"){x.fillStyle=rg(x,X,Y,r,[shade(c,.4),c,shade(c,-.5)]);x.beginPath();x.ellipse(X,Y,r*1.1,r*.8,.2,0,7);x.fill();shine(x,X,Y,r,.45);return}
 rock(x,X,Y,r,c,L.kind==="basalt"?9:12,L.kind==="basalt"?7:1);if(L.kind==="basalt"){x.fillStyle="rgba(0,0,0,.25)";for(var p=0;p<7;p++){x.beginPath();x.arc(X+Math.cos(p*1.7)*r*.5,Y+Math.sin(p*1.7)*r*.45,r*.07,0,7);x.fill()}}}
window.KELSK={stones:STONES,desc:DESC,get:look,plain:PLAIN,draw:draw,cvs:cvs};
if(!window.AG||!AG.addPack)return;
function power(k){var p=look(k).power||0;if(!p)return null;var d=document.createElement("div");d.style.cssText="text-align:center;font-size:12px;font-weight:800;color:#facc15;margin-top:2px";
 d.textContent=k==="ks_aim"?"🎯":"💪".repeat(p-1);return d}
AG.addPack({type:"kelstone",def:"ks_plain",items:STONES,
 title:T4("🪨 بەرێن کێل و بێلانێ","🪨 بەردەکانی کێڵ و بێلانێ","🪨 أحجار لعبة كيل وبيلانة","🪨 Kel & Belane stones"),
 desc:T4("بەرێ تە ل یاریا کێل و بێلانێ: بتلێن شیشەیی یێن جوان، بەرێن بهێز 💪، و بەرێ نیشانکەر 🎯 کو جهێ کەفتنێ نیشان ددەت. هەڤڕکێ تە ژی بەرێ تە دبینیت!",
  "بەردەکەت لە یاری کێڵ و بێلانێ: تەلەی شووشەی جوان، بەردی بەهێز 💪، و بەردی نیشانکەر 🎯.",
  "حجرك في لعبة كيل وبيلانة: كلات زجاجية جميلة، أحجار قوية 💪، وحجر التصويب 🎯 الذي يريك مكان السقوط.",
  "Your stone in Kel & Belane: pretty glass marbles, strong stones 💪 and the aiming stone 🎯 that shows where it lands."),
 preview:function(k){var w=document.createElement("div");w.append(cvs(96,84,function(x){draw(x,k,48,40,28)}));var p=power(k);if(p)w.append(p);return w}});
})();
