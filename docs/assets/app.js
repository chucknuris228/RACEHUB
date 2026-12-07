var WA="77077766568",S=SND,eng=null;
/* engine synth: two saws + noise, pitch follows scroll speed */
window.ambient=function(A,out){var g=A.createGain();g.gain.value=.0;var f=A.createBiquadFilter();f.type="lowpass";f.frequency.value=900;f.Q.value=4;
 var o1=A.createOscillator(),o2=A.createOscillator();o1.type="sawtooth";o2.type="square";o1.frequency.value=48;o2.frequency.value=96.5;var g2=A.createGain();g2.gain.value=.35;
 o1.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(out);o1.start();o2.start();
 var n=A.createBufferSource();n.buffer=S.noiseBuf(3);n.loop=true;var nf=A.createBiquadFilter();nf.type="bandpass";nf.frequency.value=300;var ng=A.createGain();ng.gain.value=.03;n.connect(nf);nf.connect(ng);ng.connect(out);n.start();
 eng={g:g,f:f,o1:o1,o2:o2};g.gain.setTargetAtTime(.06,A.currentTime,1)};
var v=0,last=scrollY,lt=performance.now(),kmh=0;
function tick(t){var dy=Math.abs(scrollY-last),dt=Math.max(16,t-lt);last=scrollY;lt=t;v=v*.9+(dy/dt)*.1;kmh+=((Math.min(320,v*120))-kmh)*.08;
 $("#kmh").textContent=String(Math.round(kmh)).padStart(3,"0");$("#rpm").style.width=Math.max(5,Math.min(100,kmh/3.2))+"%";
 if(eng&&S.on){var A=S.ctx,b=48+kmh*.55;eng.o1.frequency.setTargetAtTime(b,A.currentTime,.08);eng.o2.frequency.setTargetAtTime(b*2.01,A.currentTime,.08);eng.f.frequency.setTargetAtTime(600+kmh*9,A.currentTime,.1);eng.g.gain.setTargetAtTime(.05+kmh/320*.09,A.currentTime,.1)}
 requestAnimationFrame(tick)}requestAnimationFrame(tick);
/* start lights reaction */
var L5=$$("#lights i"),state=0,tmr=[],t0,best=null,laps=0;
function beep(f,d){S.tone(f,d||.18,"square",.09)}
$("#startBtn").onclick=function(){
 if(state==0){state=1;$("#react").textContent="";this.classList.add("arm");L5.forEach(function(l){l.classList.remove("on")});
  L5.forEach(function(l,i){tmr.push(setTimeout(function(){l.classList.add("on");beep(440)},800*(i+1)))});
  tmr.push(setTimeout(function(){L5.forEach(function(l){l.classList.remove("on")});state=2;t0=performance.now();beep(880,.4)},800*5+700+Math.random()*1800))}
 else if(state==1){tmr.forEach(clearTimeout);tmr=[];state=0;this.classList.remove("arm");L5.forEach(function(l){l.classList.add("on")});$("#react").textContent=T("ФАЛЬСТАРТ! Штраф +5 сек 😅","ФАЛЬСТАРТ! Айыппұл +5 сек 😅");S.tone(120,.5,"sawtooth",.1)}
 else{var ms=(performance.now()-t0)/1000;state=0;this.classList.remove("arm");laps++;if(best==null||ms<best)best=ms;$("#lapN").textContent=laps;$("#best").textContent=best.toFixed(3);
  $("#react").textContent=T("Реакция ","Реакция ")+ms.toFixed(3)+"s — "+(ms<.25?T("уровень пилота F1 🏆","F1 пилот деңгейі 🏆"):ms<.4?T("неплохо, ещё круг?","жақсы, тағы бір айналым?"):T("приезжай в кокпит потренироваться 🏎️","кокпитте жаттығуға кел 🏎️"));
  if(eng&&S.on){var A=S.ctx;eng.o1.frequency.setValueAtTime(140,A.currentTime);eng.g.gain.setValueAtTime(.16,A.currentTime);kmh=260}}};
/* class list hover photo */
var peek=$("#peek");$$("#cls li").forEach(function(li){li.addEventListener("mouseenter",function(){peek.src="img/"+li.dataset.img+".webp";peek.classList.add("on");S.tone(220,.12,"sawtooth",.05,0,440)});li.addEventListener("mouseleave",function(){peek.classList.remove("on")});
 li.addEventListener("click",function(){$$("#cls li").forEach(function(x){x.classList.remove("act")});li.classList.add("act");location.hash="gp"})});
addEventListener("mousemove",function(e){peek.style.left=e.clientX+"px";peek.style.top=e.clientY+"px"});
/* 1+1 live status: weekdays 16-20 Almaty */
function live(){var d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Almaty"})),wd=d.getDay(),h=d.getHours(),on=wd>=1&&wd<=5&&h>=16&&h<20,el=$("#live");el.classList.toggle("on",on);
 $("#liveT").textContent=on?T("СЕЙЧАС ДЕЙСТВУЕТ — до 20:00","ҚАЗІР ЖҮРІП ЖАТЫР — 20:00-ге дейін"):T("Следующее окно: будни 16:00–20:00","Келесі уақыт: жұмыс күндері 16:00–20:00")}live();setInterval(live,60000);window.onLang=live;
/* booking */
function seg(id){var v=$("#"+id+" .on").dataset.v;$$("#"+id+" button").forEach(function(b){b.onclick=function(){$$("#"+id+" button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");S.tone(660,.06,"square",.05)}});return v}
seg("br");seg("fmt");var n=4;$("#up").onclick=function(){n=Math.min(30,n+1);$("#n").textContent=n};$("#dn").onclick=function(){n=Math.max(1,n-1);$("#n").textContent=n};$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать RACEHUB 🏁","Филиал: "+$("#br .on").dataset.v,"Формат: "+$("#fmt .on").dataset.v,"Пилотов: "+n,"Дата: "+($("#d").value||"—")]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді — WhatsApp ашылуда"))};
