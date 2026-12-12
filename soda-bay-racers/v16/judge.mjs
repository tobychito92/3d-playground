import {parentPort,workerData} from 'node:worker_threads';
import {verify} from './referee.mjs';
try{parentPort.postMessage(verify(...workerData))}catch{parentPort.postMessage(null)}
