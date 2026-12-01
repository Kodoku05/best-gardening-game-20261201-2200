import {createGarden,loadGarden} from './world.js';
import {createScreenshotScene} from './shots.js';
import {renderGarden} from './render.js';
import {wireGardenInput} from './input.js';
const canvas=document.getElementById('garden'),context=canvas.getContext('2d');
const params=new URLSearchParams(location.search),shot=params.get('shot');
let state=shot?createScreenshotScene(shot,Number(params.get('seed')||1)):(loadGarden()||createGarden());
let buttons=[],previous=0;
const move=wireGardenInput(canvas,()=>state,next=>state=next,()=>buttons);
function animateGarden(now){const dt=Math.min(.05,(now-previous)/1000||0);previous=now;move(dt);state.toastTime=Math.max(0,state.toastTime-dt);state.effects=state.effects.filter(e=>(e.life-=dt)>0);buttons=renderGarden(context,state,state.shot?2.4:now/1000);requestAnimationFrame(animateGarden);}
requestAnimationFrame(animateGarden);
// A read-only view is useful to inspect the live simulation in browser tests.
window.gardenSnapshot=()=>JSON.parse(JSON.stringify(state));
