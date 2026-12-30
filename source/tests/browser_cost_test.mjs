import assert from 'node:assert/strict';
import {accumulator} from './browser_cost.mjs';
const {add,report}=accumulator();
const p=(id,cpuTime,type='renderer')=>({id,cpuTime,type});
const blank=add('blank',[p(1,7),p(2,3,'GPU')],[15,22],0);
add('during',[p(1,7.3),p(2,3.5,'GPU'),p(3,1)],[16,24,20],500);
const start=add('input',[p(1,8),p(2,4,'GPU')],[20,25],2000);
add('during',[p(1,9),p(2,5,'GPU')],[21,null],3000);
const end=add('finish',[p(1,10),p(2,6,'GPU'),p(4,.2)],[24,23,18],4800);
const q=report(blank,start,end);
assert.equal(q.blankPssMiB,37);
assert.equal(q.controlPssMiB,45);
assert.equal(q.launch.cpuSeconds,3);
assert.equal(q.launch.peakPssMiB,60);
assert.equal(q.launch.medianPssMiB,45);
assert.deepEqual(q.inputThroughRide,{wallSeconds:2.8,cpuSeconds:4.2,
 cpuByProcess:{renderer:2.2,GPU:2},pssSamples:2,medianPssMiB:55,peakPssMiB:65});
assert.deepEqual(q.samples,[
 {secondsFromInput:-2,cpuSeconds:0,pssMiB:37},
 {secondsFromInput:-1.5,cpuSeconds:1.8,pssMiB:60},
 {secondsFromInput:0,cpuSeconds:3,pssMiB:45},
 {secondsFromInput:1,cpuSeconds:5,pssMiB:null},
 {secondsFromInput:2.8,cpuSeconds:7.2,pssMiB:65}
]);
const no=add('unsupported',[p(1,11)],[],5000);
assert.equal(report(no,no,no).launch.peakPssMiB,null);
console.log('Browser CPU, short-lived processes and incomplete memory samples passed');
