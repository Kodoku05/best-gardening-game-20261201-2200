import {createGarden} from './world.js';
import {CROPS} from './config.js';
export function createScreenshotScene(name,seed=1) {
 const s=createGarden(seed);s.shot=name;s.day=name==='cover'?9:name==='play'?25:42;s.coins=name==='cover'?148:name==='play'?286:412;s.harvests=name==='cover'?18:name==='play'?43:72;s.earned=540;s.basket=name==='cover'?[3,2,0,1,0,0]:[4,3,5,6,3,2];s.seeds=[8,6,5,7,4,3];s.goalCount=name==='season'?6:4;s.goalDone=name==='season';s.tool='water';s.water=8;s.selected=8;s.gardener={x:479,y:439};s.toastTime=0;
 s.plots.forEach((p,i)=>{let crop=(i*5+Math.floor(i/6))%6;let stage=[4,2,3,1,4,0,3,4,2,4,1,3,2,0,4,3,1,4,4,3,2,1,4,3][i];if(name==='play'){crop=(crop+3)%6;stage=i%5===0?2:4;}if(name==='season'){crop=[5,2,1,5,4,3][i%6];stage=[4,3,4,2,4,1][i%6];}p.crop=crop;p.growth=stage===4?CROPS[crop].days:stage*CROPS[crop].days/4;p.moisture=i===16?10:40+(i*13)%60;});
 if(name==='cover'){s.plots[5].crop=-1;s.plots[20].crop=-1;}if(name==='season')s.summary={grew:18,dried:1,sold:84};return s;
}
