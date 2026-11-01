import {it,expect} from 'vitest';
import {device,type Network} from '../../src/engine/network';
import {mount,moveRack,unmount,portAnchor} from '../../src/engine/layout';
function fixture():Network{return {devices:[device('SW-1','switch',['FA0/1','FA0/2']),device('R1','router',['G0/0'])],cables:[],revision:0,racks:[{id:'RACK-01',position:[6,0,0]}]};}
it('mounts equipment without overlapping occupied rack slots',()=>{const n=fixture();expect(mount(n,'SW-1','RACK-01',0)).toBeNull();expect(mount(n,'R1','RACK-01',0)).toContain('occupied');expect(mount(n,'R1','RACK-01',1)).toBeNull();expect(n.devices[1].position[1]-n.devices[0].position[1]).toBe(.5);});
it('moves rack-mounted equipment and cable anchors together',()=>{const n=fixture();mount(n,'SW-1','RACK-01',2);const d=n.devices[0],before=portAnchor(d,d.ports[0]);moveRack(n,'RACK-01',1,-2);const after=portAnchor(d,d.ports[0]);expect(after).toEqual([before[0]+1,before[1],before[2]-2]);unmount(n,d.id);expect(d.rackId).toBeUndefined();expect(d.position[1]).toBe(0);});
it('centres switch ports across its front panel and keeps PC ports on the tower',()=>{const n=fixture(),d=n.devices[0];const a=portAnchor(d,d.ports[0]),b=portAnchor(d,d.ports[1]);expect(a[0]+b[0]).toBe(0);expect(a[1]).toBe(1.13);const pc=device('PC','pc',['ETH0'],[2,1,3]);portAnchor(pc,pc.ports[0]).forEach((v,i)=>expect(v).toBeCloseTo([2.72,1.95,3.185][i],8));});
it('rejects mounting a desktop PC into a network-equipment rack slot',()=>{const n=fixture();n.devices.push(device('PC','pc',['ETH0']));expect(mount(n,'PC','RACK-01',2)).not.toBeNull();});
