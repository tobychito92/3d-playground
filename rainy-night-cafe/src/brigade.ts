import type { GameSimulation } from './simulation';
import { getStationOptions, RECIPES } from './recipes';
import { getLanguage, getRecipeName, getStationLabel } from './i18n';
import type { HeldItem, RecipeId } from './types';
import {route} from './navigation';

type Task={ticket:string,recipe:RecipeId,employee:number,customer:number,step:number,elapsed:number,held:HeldItem|null};
function owner(sim:GameSimulation,key:string){
  const [type,n]=key.split('_');
  if(type==='group')return sim.groupTable.group;
  if(type==='tw')return sim.takeawayCustomers.find(c=>c.id===Number(n));
  return sim.tables.find(t=>t.id===Number(n))?.customer;
}

// Staff have a separate prep surface and can accept one explicitly assigned ticket at a time.
export function kitchenTeam(sim:GameSimulation,team:number[]){
  const bar=document.createElement('button');
  bar.id='delegate-order';bar.type='button';document.body.append(bar);
  let task:Task|undefined;
  const worker=(recipe:RecipeId)=>team.indexOf(({drink:1,hot:2,bakery:5})[RECIPES[recipe].category]);
  const text=(zh:string,en:string)=>getLanguage()==='en'?en:zh;
  const show=(s:string)=>{if(bar.textContent!==s)bar.textContent=s};
  bar.onclick=()=>{
    if(sim.screen!=='playing')return;
    if(!task){
      const focus=sim.getFocusedRecipe();
      if(!focus)return;
      const employee=worker(focus.recipe),customer=owner(sim,focus.key)?.id;
      if(employee<0||customer===undefined)return;
      task={ticket:focus.key,recipe:focus.recipe,employee,customer,step:0,elapsed:0,held:null};
      return;
    }
    if(task.held?.kind==='dish'&&!sim.player.heldItem){
      sim.player.heldItem=task.held;
      sim.selectOrder(task.ticket);
      task=undefined;
    }
  };
  const paths=new Map<number,{x:number,z:number}[]>();
  return {
    dispose(){bar.remove()},
    update(dt:number,speed:(i:number)=>number){
      bar.hidden=true;
      if(sim.screen!=='playing')return -1;
      if(task){
        const {ticket,customer}=task;
        if(owner(sim,ticket)?.id!==customer||!sim.getActiveOrderedTickets().some(t=>t.key===ticket)){
          paths.clear();task=undefined;
        }
      }
      if(!task){
        const f=sim.getFocusedRecipe();
        if(f&&worker(f.recipe)>=0){
          bar.hidden=false;show(text('交俾','Ask ')+sim.staff[worker(f.recipe)].role+' · '+getRecipeName(f.recipe));
        }
        return -1;
      }
      bar.hidden=false;
      const {recipe,employee,step,held}=task;
      const actor=sim.staff[employee];
      if(held?.kind==='dish'){
        show((sim.player.heldItem?text('先騰空雙手','Free your hands'):text('接過','Collect'))+' · '+getRecipeName(recipe));
        return employee;
      }
      const id=RECIPES[recipe].steps[step].station;
      const pos=sim.stations[id].pos;
      const option=getStationOptions(id,held).find(o=>o.targetRecipes.includes(recipe));
      if(!option){task=undefined;return -1}
      const pace=speed(team[employee]);
      show(actor.role+' · '+getStationLabel(id)+' '+(step+1)+'/'+RECIPES[recipe].steps.length);
      if(!paths.has(step))paths.set(step,route(actor,pos,sim.upgrades.extraTable));
      const path=paths.get(step)!;
      if(path.length){
        const dx=path[0].x-actor.x,dz=path[0].z-actor.z,len=Math.hypot(dx,dz);
        const f=Math.min(1,dt*4*pace/Math.max(.001,len));
        actor.x+=f*dx;actor.z+=f*dz;
        if(len<.08)path.shift();
      }else{
        task.elapsed+=dt*pace;
        if(task.elapsed>1+option.duration*1.5){
          task.held={...option.output};task.step++;task.elapsed=0;paths.clear();
        }
      }
      return employee;
    }
  };
}
