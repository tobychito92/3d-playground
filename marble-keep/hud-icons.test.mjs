import {test} from "node:test";
import assert from "node:assert/strict";
import {marbleKeys,marbleShortcut,hudIcon} from "./hud-icons.mjs";
import {ELEMENT_KEYS} from "./elements.mjs";

test("top row and number pad select the eight visible slots, in sequence",()=>{
  assert.deepEqual(Object.keys(marbleKeys),ELEMENT_KEYS);
  assert.equal(Object.values(marbleKeys).join(""),"12345678");
  for(const [kind,key] of Object.entries(marbleKeys)){
    for(const prefix of ["Digit","Numpad"])assert.equal(marbleShortcut({code:prefix+key,key}),kind);
  }
});
test("respect editing, modified keys, Num Lock off and existing handlers",()=>{
  for(const extra of [{code:"Digit9"},{code:"Numpad3",key:"PageDown"},{ctrlKey:true},{shiftKey:true},
    {altKey:true},{metaKey:true},{defaultPrevented:true},{isComposing:true},
    {target:{isContentEditable:true}},{target:{closest:()=>true}}]){
    assert.equal(marbleShortcut({code:"Digit1",key:"1",...extra}),undefined);
  }
});
test("each slot and troop has its own non-font artwork",()=>{
  const kinds=[...ELEMENT_KEYS,"scout","shield","war_drummer","golem","medic","tide_crab","tunnel_miner","forge_carrier"];
  const art=kinds.map(hudIcon);
  assert.equal(new Set(art).size,kinds.length);
  for(const icon of art)assert.match(icon,/<svg.*<(path|circle|g) /);
});
