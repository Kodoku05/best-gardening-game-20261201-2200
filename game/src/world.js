import {CROPS,SEASONS,forecast,growthStage,plotPosition} from './config.js';
export function createGarden(seed=1) {
 const state={version:1,seed,day:1,coins:36,seeds:[7,5,4,3,2,2],basket:[0,0,0,0,0,0],harvests:0,earned:0,goalCount:0,goalDone:false,tool:'water',seedChoice:0,water:12,selected:0,gardener:{x:468,y:433},plots:Array.from({length:24},()=>({crop:-1,growth:0,moisture:65})),effects:[],toast:'Welcome home. Plant a little. Let it grow.',toastTime:6,summary:null,finished:false,muted:false};
 for(const [i,c,g] of [[0,0,1],[1,1,1],[2,0,2],[6,2,2],[7,3,1],[12,0,0]]) Object.assign(state.plots[i],{crop:c,growth:g});
 return state;
}
export function currentSeason(state) { return Math.min(3,Math.floor((state.day-1)/14)); }
export function gardenDay(state) { return (state.day-1)%14+1; }
export function notify(state,message) { state.toast=message;state.toastTime=3.8; }
export function addFeedback(state,index,label,color,kind) {const p=plotPosition(index);state.effects.push({x:p.x,y:p.y-15,label,color,kind,life:1.3});}
export function chooseSeed(state,index) {state.tool='seed';state.seedChoice=index;notify(state,`Plant ${CROPS[index].name.toLowerCase()} · ${CROPS[index].days} watered days to harvest`);}
export function plantSeed(state,index) {
 const plot=state.plots[index],c=state.seedChoice;
 if(plot.crop>=0){notify(state,'This plot is growing. Choose an empty patch.');return false;}
 if(!state.seeds[c]){notify(state,'No seeds left. Buy a packet from the seed tray.');return false;}
 state.seeds[c]--;Object.assign(plot,{crop:c,growth:0});addFeedback(state,index,'Planted',CROPS[c].color,'plant');return true;
}
export function waterPlot(state,index) {
 if(state.water<=0){notify(state,'Can empty — refill at the rain barrel.');return false;}
 if(state.plots[index].moisture>=95){notify(state,'This soil is already nicely watered.');return false;}
 state.water--;state.plots[index].moisture=Math.min(100,state.plots[index].moisture+65);addFeedback(state,index,'Watered','#a8d9e0','water');return true;
}
export function harvestRipeCrop(state,index) {
 const p=state.plots[index];if(growthStage(p)!==4){notify(state,p.crop<0?'A fresh patch, ready for a seed.':'Not ripe yet. Keep the soil moist.');return false;}
 const c=p.crop,bonus=CROPS[c].season===currentSeason(state)?Math.ceil(CROPS[c].value*0.5):0;
 state.basket[c]++;state.harvests++;state.coins+=bonus;state.earned+=bonus;
 if(c===SEASONS[currentSeason(state)].goal){state.goalCount++;if(state.goalCount>=6&&!state.goalDone){state.goalDone=true;state.coins+=40;state.earned+=40;notify(state,'Season wish complete! +40 coins. Beautiful work.');}}
 addFeedback(state,index,bonus?`+${bonus} seasonal coins`:'+1 basket', '#ffe9a0','harvest');Object.assign(p,{crop:-1,growth:0});return true;
}
export function applyTool(state,index) {
 if(state.finished)return null;state.selected=index;
 const success=state.tool==='seed'?plantSeed(state,index):state.tool==='water'?waterPlot(state,index):harvestRipeCrop(state,index);
 return success?(state.tool==='seed'?'plant':state.tool==='water'?'water':'harvest'):null;
}
export function refillWater(state) {state.water=12;notify(state,'Rain barrel → watering can full. 12 / 12');return 'water';}
export function buySeeds(state) {const c=state.seedChoice,cost=CROPS[c].price*3;if(state.coins<cost){notify(state,'A few more coins will buy that packet.');return null;}state.coins-=cost;state.seeds[c]+=3;notify(state,`+3 ${CROPS[c].name.toLowerCase()} seeds. Happy planting!`);return 'coin';}
export function sellBasket(state) {const total=state.basket.reduce((v,n,i)=>v+n*CROPS[i].value,0);if(!total){notify(state,'Your basket is empty. Harvest a ripe crop first.');return null;}state.coins+=total;state.earned+=total;state.basket.fill(0);notify(state,`Harvest sold · +${total} coins`);state.soldToday=(state.soldToday||0)+total;return 'coin';}
export function endDay(state) {
 if(state.finished)return null;const rain=forecast(state.day+1,state.seed)==='Rain';let grew=0,dried=0;
 for(const p of state.plots){if(rain)p.moisture=Math.min(100,p.moisture+55);if(p.crop>=0&&p.moisture>=20&&p.growth<CROPS[p.crop].days){p.growth++;grew++;}p.moisture=Math.max(0,p.moisture-(currentSeason(state)===1?35:25));if(p.crop>=0&&p.moisture<20)dried++;}
 state.summary={grew,dried,sold:state.soldToday||0};state.soldToday=0;
 if(state.day===56){state.finished=true;notify(state,'A whole year, grown by you.');return 'day';}
 state.day++;if(gardenDay(state)===1){state.goalCount=0;state.goalDone=false;state.coins+=15;notify(state,`${SEASONS[currentSeason(state)].name} arrives · +15 seed coins`);}else notify(state,`Day ${gardenDay(state)} · ${grew} grew · ${dried} dry · ${state.summary.sold} coins sold`);
 return 'day';
}
export function finalRating(state) {return state.harvests>=90?'Keeper of abundance':state.harvests>=50?'Seasoned grower':state.harvests>=20?'Tender of small wonders':'A promising beginning';}
export function saveGarden(state) {try{localStorage.setItem('loamlight-v1',JSON.stringify({...state,effects:[],summary:null}));}catch{}}
export function loadGarden() {try{const data=JSON.parse(localStorage.getItem('loamlight-v1'));if(data?.version===1&&data.plots?.length===24)return {...data,effects:[],toast:'Welcome back to your rows.',toastTime:4};}catch{}return null;}
