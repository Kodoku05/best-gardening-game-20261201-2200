export const CROPS = [
  { name:'Radish', days:2, price:2, value:6, season:0, color:'#d66278', leaf:'#629951' },
  { name:'Carrot', days:3, price:3, value:9, season:0, color:'#ed9850', leaf:'#589151' },
  { name:'Wheat', days:4, price:4, value:13, season:3, color:'#e5bc67', leaf:'#9eae55' },
  { name:'Tomato', days:5, price:5, value:18, season:1, color:'#d9654f', leaf:'#4e8452' },
  { name:'Berry', days:6, price:6, value:23, season:1, color:'#8f75a7', leaf:'#548b63' },
  { name:'Pumpkin', days:7, price:7, value:30, season:2, color:'#d78b43', leaf:'#708f4e' },
];
export const SEASONS = [
 {name:'Spring',accent:'#658351',grass:'#a4b18a',light:'#c4cfac',rain:0.36,goal:0,subtitle:'Small seeds. New beginnings.'},
 {name:'Summer',accent:'#8b8b42',grass:'#a9b27e',light:'#cbd29f',rain:0.18,goal:3,subtitle:'Long days, sun-warmed harvests.'},
 {name:'Autumn',accent:'#b57549',grass:'#b3a282',light:'#d3bf96',rain:0.30,goal:5,subtitle:'Gather something golden.'},
 {name:'Winter',accent:'#708b8a',grass:'#aabcb0',light:'#d4dfcf',rain:0.42,goal:2,subtitle:'A quiet garden still grows.'},
];
export const BED_NAMES = ['01 / Kitchen patch','02 / The sunward bed','03 / Slow & steady','04 / A little abundance'];
export const BED_LAYOUT = [{x:54,y:252},{x:515,y:252},{x:54,y:469},{x:515,y:469}];
export function plotPosition(index) { const b=BED_LAYOUT[Math.floor(index/6)], p=index%6; return {x:b.x+72+(p%3)*128,y:b.y+50+Math.floor(p/3)*73}; }
export function growthStage(plot) { return plot.crop<0 ? -1 : Math.min(4,Math.floor(plot.growth/CROPS[plot.crop].days*4)); }
export function forecast(day, seed=1) { const season=Math.min(3,Math.floor((day-1)/14)); const roll=((day*37+seed*19)%101)/101; return roll<SEASONS[season].rain?'Rain':'Sun'; }
