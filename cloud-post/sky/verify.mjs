// Node 24. No browser, package installation or network access needed.
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
import {islands,goods,ships,missions,settlement,offers} from './career.js'
import {readMedals} from '../../shared/medals.mjs'
registerHooks({resolve(spec,ctx,next){
  if(spec==='three')return {shortCircuit:true,url:new URL('../../vendor/three/build/three.module.js',import.meta.url).href}
  if(spec.startsWith('three/addons/'))return {shortCircuit:true,url:new URL('../../vendor/three/examples/jsm/'+spec.slice(13),import.meta.url).href}
  return next(spec,ctx)
}})
const T=await import('three')
const {Flight}=await import('./flight.js')
const {makeWorld}=await import('./world.js')
const {makeShip}=await import('./fleet.js')
const {explore}=await import('./explore.js')
assert.deepEqual([islands.length,goods.length,ships.length,missions.length],[36,24,12,60])
const scene=new T.Scene(),world=makeWorld(scene,islands),f=new Flight(islands)
const state={port:0,mission:0,staff:[],cash:0,day:1,delivered:0,mode:'story',combo:0,xp:0,collection:{},facilities:[],gear:[]}
for(const m of missions){
  assert.equal(m.from,state.port)
  assert.ok(goods[m.good]&&goods[m.good].weight<=ships[0].load)
  for(const k of [...m.via,m.to])assert.ok(islands[k])
  assert.equal(new Set(offers(state).map(j=>j.to)).size,5)
  const before=state.cash
  const lines=settlement(state,{...m,elapsed:20,condition:100,story:true},3)
  assert.equal(lines.reduce((t,l)=>t+l[2],0),state.cash-before)
  state.port=m.to
}
assert.equal(state.mission,60)
const entries=explore({s:state,t:(zh,en)=>en,toast(){},save(){}},scene)
for(const a of islands){
  f.spawn(a.id)
  world({pos:f.pos,time:12,hour:a.id%24,weather:a.id%9,level:5,branches:islands.map(i=>i.id),quality:2})
  for(const o of a.obstacles)assert.ok(Math.hypot(o.x-f.pos.x,o.z-f.pos.z)>10)
  entries.update(.1,f.pos,9,12,0)
}
entries.dispose()
for(const [id] of ships.entries()){
  const ship=makeShip(id,[1,2,3,4,5,1],{name:'',pattern:0,flag:2,trail:1,charm:0,color:''},[1,3])
  ship.userData.update({time:2,dt:1/60,speed:30,boost:true,load:.7,sling:true,swingX:.1,swingZ:.1})
  assert.ok(new T.Box3().setFromObject(ship).getSize(new T.Vector3()).length()>7)
}
let count=0
for(const a of islands)for(const b of islands){
  if(a===b)continue
  f.spawn(a.id)
  const params={target:b,ship:ships[count%12],levels:[1,1,1,1,1,1],gear:[],load:(count%5)/4,sling:count%3===0,weather:count%9,assist:true}
  for(let i=0;i<5400;i++){
    params.time=i/30
    const r=f.step(1/30,{auto:true},params)
    assert.equal(r.hit,0,'impact '+a.id+' to '+b.id)
    if(r.dock!=null)break
  }
  assert.equal(f.dock,b.id,'route '+a.id+' to '+b.id)
  count++
}
for(const [v,expected] of [[{},'locked'],[{'sky.medal':1},'cleared'],[{'sky.medal':3},'gold'],[{cloud_post_save_v1:{runsCompleted:1,bestStars:3}},'gold']]){
 assert.equal(readMedals({getItem:k=>JSON.stringify(v[k])})['cloud-post'],expected)
}
console.log('PASS',count,'assisted dock pairs, 60 story settlements, 12 ship bounds, 36 port clearances, old/new medals')
