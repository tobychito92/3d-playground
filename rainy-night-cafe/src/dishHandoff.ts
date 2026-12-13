import type { GameSimulation } from './simulation';
import type { CustomerState, GroupOrderState, HeldItem, InteractableTarget } from './types';

type Order = CustomerState | GroupOrderState;
type Point = Readonly<{ x:number; y:number; z:number }>;
type Plate = { order:Order; slot:number; from:Point };
const DURATION = .34;

// Observe rendered trays only. Never start a delivery on a keypress, a ticket
// selection, a replayed network snapshot, or an item disappearing on its own.
export class DishHandoff {
  private readonly reduced = typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)');
  private waiting?: Plate & { item:HeldItem };
  private arcs: Array<Plate & { age:number }> = [];

  frame(sim:GameSimulation, nearest:InteractableTarget|null, dt:number, tray:Point|undefined,
        enabled = !document.body.dataset.crew && !(this.reduced && this.reduced.matches)) {
    if (!enabled || (sim.screen!=='playing' && sim.screen!=='paused')) {
      this.waiting=undefined;
      this.arcs.length=0;
      return;
    }
    if (sim.screen==='paused') return;
    for (let i=this.arcs.length-1;i>=0;i--) {
      if ((this.arcs[i].age+=dt)>=DURATION) this.arcs.splice(i,1);
    }

    const held=sim.player.heldItem, last=this.waiting;
    this.waiting=undefined;
    if (last && last.item!==held) {
      const {order,slot}=last;
      const delivered = 'delivered' in order
        ? sim.groupTable.group===order && order.delivered[slot]
        : order.status==='eating' && sim.tables.some(t=>t.customer===order);
      if (delivered) this.arcs.push({...last,age:0});
    }

    if (!tray || held?.kind!=='dish') return;
    const order = nearest?.kind==='group' ? sim.groupTable.group
      : nearest?.kind==='table' ? sim.tables.find(t=>t.id===nearest.tableId)?.customer : null;
    if (order?.status!=='ordered') return;
    const slot = 'items' in order
      ? order.items.findIndex((r,i)=>!order.delivered[i] && r===held.recipe)
      : order.recipe===held.recipe ? 0 : -1;
    if (slot>=0) this.waiting={order,slot,item:held,from:{x:tray.x,y:tray.y,z:tray.z}};
  }

  position(order:Order, slot:number, end:Point):Point {
    const arc=this.arcs.find(a=>a.order===order && a.slot===slot);
    if (!arc) return end;
    const {from,age}=arc;
    const t=age/DURATION, ease=t*t*(3-2*t);
    // A low, level pass just above the booth edge. Ease down onto the same
    // physical tabletop as before; no duplicate meshes or moving UI targets.
    const lift=4*t*(1-t);
    return {
      x:from.x+(end.x-from.x)*ease,
      y:from.y+(end.y-from.y)*ease+.34*lift*lift,
      z:from.z+(end.z-from.z)*ease,
    };
  }
}
