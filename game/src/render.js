import {CROPS,SEASONS,BED_LAYOUT,BED_NAMES,plotPosition,growthStage,forecast} from './config.js';
import {currentSeason,gardenDay,finalRating} from './world.js';
const INK='#334638',MUTED='#7d8167',CREAM='#faf5df',WOOD='#b78258';
let ctx,buttons=[];
function round(x,y,w,h,r=12,fill=CREAM,stroke=null){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}}
function text(value,x,y,size=14,color=INK,font='sans-serif',align='left',weight='400'){ctx.fillStyle=color;ctx.font=`${weight} ${size}px ${font}`;ctx.textAlign=align;ctx.fillText(value,x,y);}
function line(x,y,x2,y2,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();}
function ellipse(x,y,rx,ry,color,angle=0){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fill();}
function button(label,x,y,w,h,action,primary=false,active=false){round(x,y,w,h,9,primary?'#48674a':active?'#e7b979':'#efe9d3',active?'#a47646':'#d8d6bd');text(label,x+w/2,y+h/2+5,14,primary?'#fff7dc':INK,'sans-serif','center','600');buttons.push({x,y,w,h,action});}
function leaf(x,y,size,angle,color){ellipse(x,y,size,size*.38,color,angle);line(x-Math.cos(angle)*size*.5,y-Math.sin(angle)*size*.5,x+Math.cos(angle)*size*.5,y+Math.sin(angle)*size*.5,'#b7c58b55',1);}
function star(x,y,r,color){ctx.save();ctx.translate(x,y);ctx.fillStyle=color;ctx.beginPath();for(let i=0;i<8;i++){let a=i*Math.PI/4,rr=i%2?r*.3:r;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.fill();ctx.restore();}
function sun(x,y,r=10){ellipse(x,y,r,r,'#dfae52');for(let i=0;i<8;i++){let a=i*Math.PI/4;line(x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+4),x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7),'#dfae52',2);}}
function cloud(x,y){ellipse(x,y,17,7,'#adbfbb');ellipse(x-7,y-4,9,8,'#b8c9c0');ellipse(x+5,y-8,10,9,'#b8c9c0');for(let i=0;i<3;i++)line(x-10+i*10,y+11,x-13+i*10,y+17,'#779d9a',2);}
function coin(x,y,r=9){ellipse(x,y,r,r,'#d9aa52');ellipse(x,y,r-3,r-3,'#f2d18b');line(x,y-4,x,y+4,'#b18a43',1.5);}
function drawCrop(crop,stage,x,y,scale=1,time=0,ripeGlow=true){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);const c=CROPS[crop];let sway=Math.sin(time*1.6+x*.1)*.026;ctx.rotate(stage>0?sway:0);
 if(stage===0){ellipse(0,3,12,4,'#41372960');ellipse(-2,0,4,2,'#e1bc7c',-.4);line(-14,9,13,9,'#b9936655',1);ctx.restore();return;}
 const grow=[0,.4,.67,.88,1][stage],h=43*grow;
 if(stage===4&&ripeGlow){ellipse(0,-12,33,23,'#f4d27c16');}
 if(crop===2){
  for(let i=-2;i<=2;i++){const tx=i*9,tip=-h-8+Math.abs(i)*5;line(i*3,4,tx,tip,stage>=3?'#b89a50':'#7a964f',2.5);leaf(tx*.7,-h*.45,13*grow,i<0?-.9:.8,'#87984b');if(stage>=2){for(let j=0;j<4;j++){leaf(tx-3,tip+j*5,5*grow,-.8,stage===4?'#edc773':'#b4b767');leaf(tx+3,tip+j*5+2,5*grow,.8,stage===4?'#d9ad5c':'#a9b05c');}line(tx,tip,tx,tip-6,'#e6c98b',1);}}
 } else if(crop===0||crop===1){
  const rootY=crop===0?-3:-1;
  if(stage>=3){if(crop===0){ellipse(0,rootY,15*grow,13*grow,stage===4?c.color:'#a6ad74');ellipse(-4,-7,5,4,'#f4b7a66b');ctx.fillStyle='#f7dbb1';ctx.beginPath();ctx.moveTo(-5,6);ctx.quadraticCurveTo(0,21,5,6);ctx.fill();}else{ctx.fillStyle=stage===4?c.color:'#bdba72';ctx.beginPath();ctx.moveTo(-11,-7);ctx.quadraticCurveTo(-9,7,1,21);ctx.quadraticCurveTo(12,4,11,-7);ctx.closePath();ctx.fill();line(-6,0,0,2,'#a96d3d',1.2);line(0,7,5,8,'#a96d3d',1);}}
  for(let i=-2;i<=2;i++){const a=i*.47-1.57,tx=Math.cos(a)*h*.65,ty=Math.sin(a)*h;line(0,-7,tx,ty,c.leaf,2.5);if(crop===1){for(let j=1;j<4;j++){leaf(tx*j/4-5,ty*j/4,8*grow,-.55,c.leaf);leaf(tx*j/4+5,ty*j/4,8*grow,.55,c.leaf);}}else leaf(tx,ty,13*grow,a,c.leaf);}
 } else if(crop===5){
  line(-25*grow,-1,26*grow,-7,'#67864c',3);for(let i=-1;i<=1;i++)leaf(i*22*grow,-15*grow,18*grow,i*.65-.3,c.leaf);
  if(stage>=3){const color=stage===4?c.color:'#a1ab68';ellipse(0,-5,26*grow,21*grow,color);for(let i=-1;i<=1;i++) {ctx.strokeStyle=stage===4?'#b66b36':'#7c9253';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(i*8*grow,-5,9*grow,20*grow,0,0,Math.PI*2);ctx.stroke();}line(0,-25*grow,3,-33*grow,'#687343',5);ellipse(-8,-13,5,8,'#edb96d77',.5);}
 } else {
  line(0,5,0,-h,c.leaf,4*grow);for(let i=0;i<5;i++){const side=i%2?1:-1,ly=-10-i*6*grow;line(0,ly,side*20*grow,ly-8,c.leaf,2);leaf(side*20*grow,ly-8,17*grow,side*.6,c.leaf);}
  if(crop===3&&stage>=2){line(9,4,9,-53*grow,'#ab8b64',2);line(-3,-20,12,-20,'#c7ab7b',1);}
  if(stage>=3){const fruits=crop===3?[[-15,-14],[17,-27],[3,-39]]:[[-19,-15],[-10,-22],[1,-14],[15,-30],[22,-20],[4,-38]];for(const [fx,fy] of fruits){const r=crop===3?9:6;ellipse(fx*grow,fy*grow,r*grow,r*grow,stage===4?c.color:'#9eaf70');ellipse((fx-2)*grow,(fy-3)*grow,2*grow,2*grow,'#f8e4c0aa');if(crop===3){line(fx*grow,(fy-r)*grow,(fx+4)*grow,(fy-r-2)*grow,'#608046',2);}}}else if(stage===2)star(12,-27,4,'#eed789');
 }
 if(stage===1){leaf(-7,-13,10,-.5,'#8faa60');leaf(7,-18,10,.5,'#709553');}
 ctx.restore();
}
function drawBackdrop(state){const season=SEASONS[currentSeason(state)];ctx.fillStyle=season.grass;ctx.fillRect(0,0,1280,800);const grad=ctx.createLinearGradient(0,170,0,660);grad.addColorStop(0,season.light);grad.addColorStop(1,season.grass);ctx.fillStyle=grad;ctx.fillRect(22,202,950,477);
 for(let i=0;i<280;i++){const x=25+(i*137%938),y=204+(i*83%459);line(x,y,x+2,y-4,'#536a3c18',1);if(i%8===0){ellipse(x+4,y-2,2,2,'#e7d7a74d');}}
 // The paths divide four working beds, with tiny, worn stepping stones.
 round(471,228,41,442,19,'#d7cba4');round(37,424,925,39,19,'#d7cba4');for(let i=0;i<13;i++){const x=55+i*71;ellipse(x,444+(i%2)*3,17,7,'#beb99b');ellipse(x-2,442+(i%2)*3,14,5,'#e6ddbd');}for(let i=0;i<6;i++)ellipse(491+(i%2)*3,264+i*65,10,15,'#eee2bf77');
 // Fence and small perennial flowers at the garden edges.
 for(let i=0;i<26;i++){let x=29+i*36;round(x,218,7,20,2,'#eee0b8');}line(29,228,937,228,'#e2d0a7',4);
 for(let i=0;i<14;i++){const x=32+(i*67)%909,y=i%2?655:240;line(x,y,x,y-9,'#758957',1);for(let j=0;j<5;j++)ellipse(x+Math.cos(j*1.25)*3,y-10+Math.sin(j*1.25)*3,2,2,i%2?'#f3e5b8':'#dcb6a5');}
}
function drawCalendar(state){const season=SEASONS[currentSeason(state)],day=gardenDay(state);round(42,105,914,104,17,'#faf5df');text('THE SEASON CALENDAR',63,129,10,MUTED,'sans-serif','left','700');text(season.name,63,164,30,season.accent,'Georgia');text(`Year 1  /  Day ${day} of 14`,64,187,13,MUTED);
 for(let i=0;i<14;i++){const x=254+i*30;round(x,140,24,30,6,i+1===day?season.accent:i+1<day?'#dfe5c7':'#eee9d4');text(i+1,x+12,160,11,i+1===day?'#fff7dc':i+1<day?'#7e9163':'#acae95','sans-serif','center',i+1===day?'700':'400');}text(day===14?'A new season arrives tomorrow':`${14-day} quiet days until the season turns`,254,188,12,MUTED);
 line(699,127,699,188,'#dedcc4',1);const today=forecast(state.day,state.seed),tomorrow=forecast(Math.min(56,state.day+1),state.seed);if(today==='Sun')sun(730,145,8);else cloud(730,145);text('TODAY',752,136,9,MUTED,'sans-serif','left','700');text(today==='Sun'?'Soft sunshine':'Passing rain',752,157,14);text(`Tomorrow: ${tomorrow==='Sun'?'sunshine':'rain showers'}`,718,185,12,MUTED);
}
function drawBed(state,bedIndex,time){const b=BED_LAYOUT[bedIndex];round(b.x-2,b.y+4,422,179,13,'#6a694b40');round(b.x,b.y,416,174,11,'#966447');round(b.x,b.y-5,416,170,10,WOOD);round(b.x+9,b.y+4,398,151,5,'#624736');round(b.x+17,b.y+12,382,136,5,'#72523b');
 for(let p=0;p<6;p++){const i=bedIndex*6+p,plot=state.plots[i],pos=plotPosition(i),wet=plot.moisture/100;const shade=`rgb(${Math.round(126-52*wet)},${Math.round(87-26*wet)},${Math.round(59-14*wet)})`;round(pos.x-57,pos.y-29,114,63,9,shade);for(let j=0;j<12;j++){const sx=pos.x-49+(j*31%99),sy=pos.y-20+(j*17%45);ellipse(sx,sy,1.3,.8,'#d9af7040');}if(i===state.selected){round(pos.x-58,pos.y-30,116,65,10,null,'#e9d89b');line(pos.x-49,pos.y+32,pos.x-20,pos.y+32,'#f7d58e',2);}
 if(plot.moisture<20){line(pos.x+38,pos.y+9,pos.x+33,pos.y+17,'#e5be7a',2);line(pos.x+33,pos.y+17,pos.x+40,pos.y+25,'#e5be7a',2);text('!',pos.x+43,pos.y-10,15,'#ecc985','sans-serif','center','700');}
 else{for(let d=0;d<3;d++)ellipse(pos.x+36+d*5,pos.y+25,1.6,1.6,d<Math.ceil(wet*3)?'#b9c3a0':'#ab9c7650');}
 if(plot.crop>=0)drawCrop(plot.crop,growthStage(plot),pos.x,pos.y+8,1,time);else {text('+',pos.x,pos.y+5,20,'#ba9a6a80','sans-serif','center');}
 if(growthStage(plot)===4){ellipse(pos.x+43,pos.y-20,4,4,'#e4c56c');star(pos.x+43,pos.y-20,3,'#fff0b2');}
 }
 round(b.x,b.y+151,416,14,4,'#c08c60');line(b.x+5,b.y+155,b.x+410,b.y+155,'#dda975',1);for(const sx of [b.x+8,b.x+408]){ellipse(sx,b.y+157,2,2,'#78573e');}
 round(b.x+119,b.y+153,178,20,4,'#f2e5bd');text(BED_NAMES[bedIndex],b.x+208,b.y+167,10,'#725d42','sans-serif','center','600');
}
function drawGardener(state,time){const {x,y}=state.gardener;ctx.save();ctx.translate(x,y);ellipse(2,10,22,8,'#35473030');line(-6,-7,-9,8,'#4e645a',8);line(8,-7,11,8,'#4e645a',8);ellipse(-10,10,7,4,'#654d38');ellipse(12,10,7,4,'#654d38');round(-14,-41,29,36,10,'#e1a37c');round(-12,-28,25,24,3,'#6a8870');line(-6,-39,-6,-18,'#4d715d',3);line(8,-39,8,-18,'#4d715d',3);round(-6,-21,13,10,2,'#91a188');ellipse(0,-52,12,14,'#ecc4a0');ellipse(-2,-61,14,6,'#75583a');ellipse(0,-63,25,6,'#e3c78a');ellipse(0,-68,16,10,'#ddc184');line(-13,-64,13,-64,'#9a7651',3);ellipse(5,-51,1.4,1.4,'#4b5140');line(9,-45,13,-43,'#bc8c6a',1.5);
 // A can always in hand: curved handle, brass rose and visible spout.
 line(13,-33,26,-25,'#edc5a1',8);round(21,-25,27,22,5,'#729c99');ctx.strokeStyle='#547e7b';ctx.lineWidth=4;ctx.beginPath();ctx.arc(25,-26,10,Math.PI,Math.PI*2);ctx.stroke();line(44,-18,60,-30,'#729c99',7);ellipse(61,-31,5,8,'#afc1a6',.6);line(29,-20,29,-9,'#abc8b8',2);
 if(state.tool==='water'&&(state.shot||state.effects.some(e=>e.kind==='water'))){for(let i=0;i<9;i++){const t=(time*1.7+i*.13)%1;ellipse(65+t*28+(i%3)*3,-26+t*43,1.8,3,'#d1eeeb',-.5);}}
 ctx.restore();}
function drawHeader(state){ctx.fillStyle='#f7f1da';ctx.fillRect(0,0,1280,89);line(0,88,1280,88,'#e1ddbf',1);leaf(51,35,15,-.6,'#6b895c');leaf(40,49,11,.6,'#8f9e6a');line(40,60,53,29,'#6b895c',2);text('Loamlight Rows',76,52,35,INK,'Georgia');text('A LITTLE GARDEN. A WHOLE YEAR.',78,73,10,MUTED,'sans-serif','left','600');text(SEASONS[currentSeason(state)].subtitle,568,47,16,'#8b8e73','Georgia');text('Take your time. Nothing grows without a little care.',568,68,11,MUTED);coin(1012,43,13);text(state.coins,1034,51,27,INK,'Georgia');text('COINS',1094,49,10,MUTED,'sans-serif','left','600');button(state.muted?'Sound off  M':'Sound on  M',1155,27,97,33,'mute');}
function drawSidebar(state,time){round(979,105,277,543,17,CREAM);text('THE GARDEN SHED',999,133,11,MUTED,'sans-serif','left','700');text('One small task at a time.',999,157,17,INK,'Georgia');
 button('Water  W',998,175,115,36,'water',false,state.tool==='water');button('Harvest  H',1121,175,116,36,'harvest',false,state.tool==='harvest');
 text('WATERING CAN',999,236,10,MUTED,'sans-serif','left','700');text(`${state.water} / 12`,1235,236,12,INK,'sans-serif','right','600');round(999,247,154,9,4,'#dfdfc7');round(999,247,154*state.water/12,9,4,'#82aba5');button('Refill',1163,242,74,27,'refill');
 line(999,284,1236,284,'#dedcc4',1);text('HARVEST BASKET',999,309,10,MUTED,'sans-serif','left','700');text(state.basket.reduce((a,b)=>a+b,0)+' picked',1235,309,11,MUTED,'sans-serif','right');
 for(let i=0;i<6;i++){const x=1018+(i%3)*78,y=345+Math.floor(i/3)*46;drawCrop(i,4,x,y,0.43,time,false);text('×'+state.basket[i],x+18,y+4,13,INK,'sans-serif','left','600');}
 const value=state.basket.reduce((v,n,i)=>v+n*CROPS[i].value,0);button(`Sell basket  ·  ${value} coins`,998,409,239,34,'sell',true);
 line(999,459,1236,459,'#dedcc4',1);const goal=CROPS[SEASONS[currentSeason(state)].goal];text('A WISH FOR '+SEASONS[currentSeason(state)].name.toUpperCase(),999,483,10,MUTED,'sans-serif','left','700');const plurals=['radishes','carrots','wheat','tomatoes','berries','pumpkins'];text(`Harvest 6 ${plurals[SEASONS[currentSeason(state)].goal]}`,999,508,18,INK,'Georgia');round(999,524,238,7,3,'#e2dfc5');round(999,524,238*Math.min(1,state.goalCount/6),7,3,state.goalDone?'#a7b06a':'#739267');text(`${Math.min(6,state.goalCount)} / 6 picked`,999,550,12,MUTED);text(state.goalDone?'✓ 40 coins earned':'+40 coins',1235,550,12,'#977442','sans-serif','right','600');text('Favourite-season crops give',999,581,12,MUTED);text('a 50% coin bonus when picked.',999,599,12,MUTED);drawCrop(SEASONS[currentSeason(state)].goal,4,1220,623,.48,time,false);
 text(`${state.harvests} harvests this year`,999,629,12,INK);
}
function drawSeedTray(state,time){round(42,678,914,100,15,CREAM);text('THE SEED TRAY',58,698,10,MUTED,'sans-serif','left','700');text('★ Seasonal favourites earn +50%',483,698,10,'#7c814a','sans-serif','center','600');text('Click to choose · 1–6',940,698,10,MUTED,'sans-serif','right');
 for(let i=0;i<6;i++){const x=55+i*121,chosen=state.tool==='seed'&&state.seedChoice===i,c=CROPS[i];round(x,708,113,57,8,chosen?'#e7d6aa':'#eee9d2',chosen?'#9c9e68':null);drawCrop(i,4,x+20,748,.48,time,false);text(c.name,x+39,729,13,INK,'sans-serif','left','600');if(c.season===currentSeason(state))star(x+102,718,4,'#a18b46');text(`${c.days}d · ${c.price}c`,x+39,748,11,MUTED);round(x+7,712,15,15,4,'#faf6e4');text(i+1,x+14.5,723,9,MUTED,'sans-serif','center');text('×'+state.seeds[i],x+106,760,11,INK,'sans-serif','right','600');buttons.push({x,y:708,w:113,h:57,action:'seed:'+i});}
 const c=CROPS[state.seedChoice];button(`Buy 3 · ${c.price*3}c`,791,712,150,30,'buy');text(c.name+' seeds',866,759,11,MUTED,'sans-serif','center');
 button('End day  →  Enter',979,678,277,52,'day',true);text('WASD / arrows move · Space to tend',1117,755,11,INK,'sans-serif','center');text('Water → grow → harvest → repeat',1117,773,10,'#f7f1d6','sans-serif','center');
}
function drawPlotStatus(state){const p=state.plots[state.selected],crop=p.crop<0?null:CROPS[p.crop],stage=growthStage(p),names=['Seed','Sprout','Young','Mature','Ripe'];round(177,646,648,25,12,'#f6f0d9e8');text(crop?`${crop.name}  /  ${names[stage]}  ·  ${Math.min(crop.days,p.growth)} / ${crop.days} watered days`:'Empty loam  /  choose a seed, then click to plant',194,663,11,INK);text(`Soil ${p.moisture}%${p.moisture<20?' · DRY':' · moist'}`,807,663,11,p.moisture<20?'#ad603d':MUTED,'sans-serif','right');}
function drawEffects(state,time){for(const e of state.effects){const t=1-e.life/1.3;ctx.globalAlpha=Math.min(1,e.life*2);text(e.label,e.x,e.y-t*40,15,e.color,'sans-serif','center','700');for(let i=0;i<7;i++){const a=i*.9;star(e.x+Math.cos(a)*t*39,e.y+Math.sin(a)*t*30,3*(1-t),e.color);}ctx.globalAlpha=1;}}
function drawSummary(state){if(!state.summary||state.finished)return;const s=state.summary;round(228,375,541,96,14,'#f9f3dc','#c2b58d');text(gardenDay(state)===14?'Tomorrow, the season turns.':'A day of small progress.',249,403,23,INK,'Georgia');text(`${s.grew} crops grew     ${s.dried} plots need water     ${s.sold} coins sold`,249,431,14,MUTED);text('Soil, crops and water carry into tomorrow.',249,454,11,MUTED);button('Keep tending',641,389,110,35,'dismiss');}
function drawFinalScore(state){ctx.fillStyle='#283e32b8';ctx.fillRect(0,89,1280,711);round(340,205,600,390,23,CREAM);text('YOUR FIRST YEAR',640,251,12,MUTED,'sans-serif','center','700');text('A garden to call your own.',640,303,35,INK,'Georgia','center');leaf(640,341,18,-.5,'#7c9867');text(finalRating(state),640,385,24,'#a27843','Georgia','center');text(`${state.coins} coins  ·  ${state.harvests} harvests  ·  4 seasons tended`,640,432,17,INK,'sans-serif','center');const basket=state.basket.reduce((sum,n,i)=>sum+n*CROPS[i].value,0);text(`Unsold basket worth ${basket} coins · lifetime earnings ${state.earned}`,640,462,13,MUTED,'sans-serif','center');text('Every row began with a single seed.',640,498,17,MUTED,'Georgia','center');button('Grow another year',511,530,258,43,'replay',true);}
export function renderGarden(context,state,time){ctx=context;buttons=[];drawBackdrop(state);drawHeader(state);drawCalendar(state);for(let i=0;i<4;i++)drawBed(state,i,time);drawGardener(state,time);drawSidebar(state,time);drawPlotStatus(state);drawSeedTray(state,time);drawEffects(state,time);drawSummary(state);if(state.toastTime>0){const width=Math.min(780,state.toast.length*7.4+40);round(499-width/2,612,width,31,12,'#334d3eef');text(state.toast,499,633,13,'#fff5d6','sans-serif','center');}if(state.finished)drawFinalScore(state);return buttons;}
