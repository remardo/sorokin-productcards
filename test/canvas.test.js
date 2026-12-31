import { textBox } from '../src/canvas.js';
import test from 'node:test';
import assert from 'node:assert/strict';
test('narrow title reduces font before breaking an ordinary word',()=>{const rendered=[];const ctx={font:'',measureText(s){return {width:[...s].length*parseInt(this.font.split(' ')[1])*.6}},fillText(s){rendered.push(s)}};const warnings=[];textBox(ctx,'Настольная лампа',48,48,300,230,52,28,600,warnings,'Название');assert.deepEqual(rendered,['Настольная','лампа']);assert.deepEqual(warnings,[]);});
