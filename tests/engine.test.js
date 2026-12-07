import {test} from 'node:test';import assert from 'node:assert/strict';import {create,neighbors,seed,move} from '../www/engine.js';
test('Nachbarn am Rand',()=>assert.equal(neighbors(8,0).length,3));
test('Erster Zug sicher, exakt zehn Haufen',()=>{let g=create(8,10);seed(g,0);assert.equal(g.cells.filter(c=>c.mine).length,10);assert.ok(!g.cells[0].mine);});
test('Markieren ohne Zugwechsel',()=>{let g=create(8,10,2);move(g,1,true);assert.equal(g.turn,0);assert.equal(g.cells[1].flag,true);assert.equal(move(g,1),false);});
test('Haufen im Duell beendet Spiel nicht',()=>{let g=create(8,10,2);seed(g,0);move(g,g.cells.findIndex(c=>c.mine));assert.equal(g.score[0],-5);assert.equal(g.turn,1);assert.equal(g.ended,false);});
test('Einzelspiel endet bei Haufen',()=>{let g=create(8,10);seed(g,0);move(g,g.cells.findIndex(c=>c.mine));assert.equal(g.ended,true);});
test('Alle sicheren Felder ergeben Sieg',()=>{let g=create(8,10);seed(g,0);g.cells.forEach((c,i)=>{if(!c.mine)move(g,i)});assert.equal(g.won,true);assert.equal(g.score[0],54);});
import {generate,solvable,seededRandom,hint} from '../www/engine.js';
test('Logikfelder aller Stufen nachweisbar lösbar',()=>{for(let [n,c] of [[9,10],[16,40],[30,99]]){let success=0;for(let k=0;k<10;k++){let g=create(n,c,1,{logic:true,rows:n===30?16:n});if(generate(g,k,seededRandom(`${n}-${k}`))){assert.ok(solvable(g,k));success++;}else assert.equal(g.started,false);}assert.ok(success>0);}});
test('Tagesrätsel reproduzierbar',()=>{let a=create(8,10,1,{logic:true}),b=create(8,10,1,{logic:true});generate(a,36,seededRandom('2026-12-07easy'));generate(b,36,seededRandom('2026-12-07easy'));assert.deepEqual(a,b);});
test('Duell erste Öffnung neutral',()=>{let g=create(8,10,2);move(g,0);assert.deepEqual(g.score,[0,0]);assert.equal(g.turn,1);});
test('Generator meldet Fehlschlag statt Zufallsfeld',()=>{let g=create(8,10,1,{logic:true});assert.equal(generate(g,0,Math.random,0),false);assert.equal(g.started,false);});
test('Tipp nutzt sichtbare Zahlen',()=>{let g=create(3,1);g.cells[0].open=true;g.cells[0].num=1;g.cells[1].flag=true;assert.equal(hint(g).mark,false);});

import {reveal,levels} from '../www/engine.js';
test('Nur Startfeld geschützt',()=>{let g=create(9,10);seed(g,0,()=>0);assert.ok(g.cells[1].mine);assert.ok(!g.cells[0].mine);});
test('Aufdeckmodi auf leerem Feld',()=>{for(let [mode,count] of [['classic',25],['limited',9],['single',1]]){let g=create(5,0,1,{revealMode:mode});assert.equal(reveal(g,12),count);}});
test('Rechteck und Rand',()=>{let g=create(...levels.hard,1,{rows:16});assert.equal(g.cells.length,480);assert.deepEqual(neighbors(30,479,16).sort((a,b)=>a-b),[448,449,478]);seed(g,479);assert.equal(g.cells.filter(c=>c.mine).length,99);});
test('Markierungslimit und Entfernen',()=>{let g=create(3,1);assert.ok(move(g,0,true));assert.equal(move(g,1,true),false);assert.ok(move(g,0,true));assert.ok(move(g,1,true));});
test('Schnellaufdecken mit korrekter Markierung',()=>{let g=create(3,1,1,{revealMode:'single'});seed(g,0,()=>0);move(g,0);move(g,1,true);assert.ok(move(g,0));assert.ok(g.cells[3].open&&g.cells[4].open);});
test('Schnellaufdecken mit falscher Markierung verliert',()=>{let g=create(3,1,1,{revealMode:'single'});seed(g,0,()=>0);move(g,0);move(g,3,true);assert.ok(move(g,0));assert.ok(g.ended&&!g.won);});
test('Schnellaufdecken ohne passende Anzahl bleibt wirkungslos',()=>{let g=create(3,1);seed(g,0,()=>0);move(g,0);assert.equal(move(g,0),false);});

test('Normaler erster Klick öffnet freies Feld ohne Raten',()=>{for(const [n,c] of Object.values(levels))for(const mode of ['classic','limited','single'])for(let k=0;k<100;k++){let g=create(n,c,1,{rows:n===30?16:n,revealMode:mode});let i=(k*7)%g.cells.length;assert.ok(move(g,i,false,seededRandom(`${n}-${mode}-${k}`)));assert.equal(g.cells[i].num,0);assert.ok(neighbors(g.n,i,g.rows).every(j=>!g.cells[j].mine));assert.equal(g.cells.filter(c=>c.mine).length,c);const open=g.cells.filter(c=>c.open).length;const ns=neighbors(g.n,i,g.rows).length;if(mode==='single')assert.equal(open,1);else if(mode==='limited')assert.equal(open,ns+1);else assert.ok(open>=ns+1);}});
test('Kleines volles Feld fällt auf geschütztes Startfeld zurück',()=>{let g=create(3,1);assert.ok(move(g,4,false,seededRandom('voll')));assert.equal(g.cells.filter(c=>c.mine).length,1);assert.ok(!g.cells[4].mine);});

import {validSession} from '../www/engine.js';
test('Beschädigte Spielstände werden abgelehnt',()=>{let g=create(9,10);let v={g,level:'easy',mode:'solo',elapsed:0};assert.ok(validSession(v));g.cells[0].num=8;assert.equal(validSession(v),false);g.cells[0].num=0;g.rows=8;assert.equal(validSession(v),false);});
test('Gültiger gestarteter Spielstand',()=>{let g=create(9,10);move(g,40,false,seededRandom('restore'));assert.ok(validSession({g,level:'easy',mode:'solo',elapsed:12}));});
