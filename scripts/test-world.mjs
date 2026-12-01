import assert from 'node:assert/strict';
import {createGarden,chooseSeed,applyTool,endDay,sellBasket,buySeeds,refillWater,harvestRipeCrop} from '../game/src/world.js';
import {CROPS,growthStage} from '../game/src/config.js';
const s=createGarden();s.plots.forEach(p=>Object.assign(p,{crop:-1,growth:0,moisture:100}));
for(let i=0;i<6;i++){chooseSeed(s,i);assert.equal(applyTool(s,i),'plant');}
for(let day=0;day<7;day++){s.plots.forEach(p=>p.moisture=100);endDay(s);}
for(let i=0;i<6;i++){assert.equal(growthStage(s.plots[i]),4);assert.ok(harvestRipeCrop(s,i));assert.equal(s.basket[i],1);}
const before=s.coins;sellBasket(s);assert.equal(s.coins-before,CROPS.reduce((v,c)=>v+c.value,0));assert.equal(s.basket.reduce((a,b)=>a+b),0);
s.water=0;s.tool='water';assert.equal(applyTool(s,0),null);refillWater(s);assert.equal(s.water,12);
s.seedChoice=0;const count=s.seeds[0];buySeeds(s);assert.equal(s.seeds[0],count+3);
const dry=createGarden(0);dry.day=1;dry.plots[0]={crop:5,growth:0,moisture:0};endDay(dry);assert.equal(dry.plots[0].growth,0);
const goal=createGarden();for(let i=0;i<6;i++){goal.plots[i]={crop:0,growth:2,moisture:50};harvestRipeCrop(goal,i);}assert.equal(goal.goalDone,true);assert.equal(goal.goalCount,6);assert.equal(goal.coins,94);
while(s.day<56)endDay(s);assert.equal(s.finished,false);endDay(s);assert.equal(s.finished,true);const day=s.day;endDay(s);assert.equal(s.day,day);
console.log('PASS world: all six crop schedules, harvest, basket sale, tank refill, seed buying, dry-soil stall, seasonal goal, 56-day ending');
