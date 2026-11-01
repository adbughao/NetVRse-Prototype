import {it,expect} from 'vitest';
import {configurationMistake} from '../../src/engine/assessment';
import {makeScenario} from '../../src/engine/scenarios';
import {clone,getDevice} from '../../src/engine/network';
it('accepts a working default route equivalent instead of penalizing a valid solution',()=>{const before=makeScenario('L10'),after=clone(before);getDevice(after,'R1').routes=[{network:'0.0.0.0',mask:'0.0.0.0',via:'172.16.12.2'}];expect(configurationMistake('L10',before,after)).toBe(false);getDevice(after,'R1').routes[0].via='172.16.12.99';expect(configurationMistake('L10',before,after)).toBe(true);});
