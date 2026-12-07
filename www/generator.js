import {generate,seededRandom} from './engine.js';
self.onmessage=({data:{game,i,seed}})=>self.postMessage(generate(game,i,seed===null?Math.random:seededRandom(seed))?game:null);
