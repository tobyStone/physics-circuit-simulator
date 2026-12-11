import { CircuitComponent, CircuitModel } from './types';

export function repairCustomCircuit(c: CircuitModel): CircuitModel {
  const comps = c.components || [];
  const origBat = comps.find(comp => comp.type === 'Battery');
  const origResistors = comps.filter(comp => comp.type === 'Resistor');
  const seriesRes = origResistors.find(r => (r.name || '').toLowerCase().includes('series'));
  const parallelRes = origResistors.filter(r => (r.name || '').toLowerCase().includes('parallel'));

  const matchesBrokenMixedCustom =
    Boolean(origBat) &&
    origResistors.length === 3 &&
    ((Boolean(seriesRes) && parallelRes.length === 2) || c.name === 'Custom Circuit 3');

  if (!matchesBrokenMixedCustom || !origBat) {
    return {
      ...c,
      update: new Function('components', (c.updateFunctionBody || '') + '\nreturn components;') as CircuitModel['update'],
    };
  }

  const rS1 = seriesRes || origResistors[0];
  const rP1 = parallelRes[0] || origResistors[1];
  const rP2 = parallelRes[1] || origResistors[2];

  const batVal = typeof origBat.value === 'number' && origBat.value > 0 ? origBat.value : 12;
  const rS1Val = typeof rS1.value === 'number' && rS1.value > 0 ? rS1.value : 50;
  const rP1Val = typeof rP1.value === 'number' && rP1.value > 0 ? rP1.value : 50;
  const rP2Val = typeof rP2.value === 'number' && rP2.value > 0 ? rP2.value : 50;

  return {
    ...c,
    description: 'Mixed series and parallel resistor circuit. Click the Main Switch to turn electricity on or off and adjust the sliders to explore current and voltage.',
    sqaNotes: `Mixed Series & Parallel Circuit:

1. Parallel section (Parallel Resistor 1 & Parallel Resistor 2):
   1 / R_p = 1 / R_p1 + 1 / R_p2
   R_p = (R_p1 × R_p2) / (R_p1 + R_p2)

2. Total resistance:
   R_total = R_s1 + R_p

3. Current & Voltage:
   • Total current I = V_supply / R_total flows through Series Resistor 1.
   • At the junction, current splits between Parallel Resistor 1 and Parallel Resistor 2.
   • Click the Main Switch at the bottom to toggle electricity on or off!`,
    metadata: {
      ...c.metadata,
      repaired: true,
      preserveWireDirection: true,
      calculateTotalResistance: (components: CircuitComponent[]) => {
        const rs1 = components.find(comp => comp.id === 'res_s1')?.value || 0;
        const rp1 = Math.max(0.1, components.find(comp => comp.id === 'res_p1')?.value || 1);
        const rp2 = Math.max(0.1, components.find(comp => comp.id === 'res_p2')?.value || 1);
        return rs1 + (rp1 * rp2) / (rp1 + rp2);
      },
    },
    components: [
      {
        id: 'bat1',
        type: 'Battery',
        name: origBat.name || 'Power Supply',
        value: batVal,
        current: 0,
        voltageDrop: batVal,
        metadata: {
          x: 3,
          y: 4,
          orientation: 'vertical',
          adjustable: true,
          min: 0,
          max: Math.max(24, Number(origBat.metadata?.max) || 24),
          step: 1,
          unit: 'V',
          labelPos: 'left',
        },
      },
      {
        id: 'res_s1',
        type: 'Resistor',
        name: rS1.name || 'Series Resistor 1',
        value: rS1Val,
        current: 0,
        voltageDrop: 0,
        metadata: {
          x: 5,
          y: 3,
          orientation: 'horizontal',
          adjustable: true,
          min: 1,
          max: Math.max(100, Number(rS1.metadata?.max) || 100),
          step: 1,
          unit: 'Ω',
          labelPos: 'top',
        },
      },
      {
        id: 'res_p1',
        type: 'Resistor',
        name: rP1.name || 'Parallel Resistor 1',
        value: rP1Val,
        current: 0,
        voltageDrop: 0,
        metadata: {
          x: 9,
          y: 2,
          orientation: 'horizontal',
          adjustable: true,
          min: 1,
          max: Math.max(100, Number(rP1.metadata?.max) || 100),
          step: 1,
          unit: 'Ω',
          labelPos: 'top',
        },
      },
      {
        id: 'res_p2',
        type: 'Resistor',
        name: rP2.name || 'Parallel Resistor 2',
        value: rP2Val,
        current: 0,
        voltageDrop: 0,
        metadata: {
          x: 9,
          y: 4,
          orientation: 'horizontal',
          adjustable: true,
          min: 1,
          max: Math.max(100, Number(rP2.metadata?.max) || 100),
          step: 1,
          unit: 'Ω',
          labelPos: 'bottom',
        },
      },
      {
        id: 'sw1',
        type: 'Switch',
        name: 'Main Switch',
        value: 1,
        current: 0,
        voltageDrop: 0,
        metadata: {
          x: 7.5,
          y: 6,
          orientation: 'horizontal',
          labelPos: 'bottom',
        },
      },
    ],
    wirePaths: [
      // Battery top up and right to Series Resistor 1
      { from: 'bat1', to: 'res_s1', currentSourceId: 'bat1', path: [{ x: 3, y: 4 }, { x: 3, y: 3 }, { x: 5, y: 3 }] },
      // Series Resistor 1 to parallel split junction
      { from: 'res_s1', to: 'res_p1', currentSourceId: 'bat1', path: [{ x: 5, y: 3 }, { x: 7, y: 3 }] },
      // Upper parallel branch (Parallel Resistor 1)
      { from: 'res_s1', to: 'res_p1', currentSourceId: 'res_p1', path: [{ x: 7, y: 3 }, { x: 7, y: 2 }, { x: 9, y: 2 }] },
      { from: 'res_p1', to: 'sw1', currentSourceId: 'res_p1', path: [{ x: 9, y: 2 }, { x: 11, y: 2 }, { x: 11, y: 3 }] },
      // Lower parallel branch (Parallel Resistor 2) - clean single branch, no stray wire
      { from: 'res_s1', to: 'res_p2', currentSourceId: 'res_p2', path: [{ x: 7, y: 3 }, { x: 7, y: 4 }, { x: 9, y: 4 }] },
      { from: 'res_p2', to: 'sw1', currentSourceId: 'res_p2', path: [{ x: 9, y: 4 }, { x: 11, y: 4 }, { x: 11, y: 3 }] },
      // Rejoin down and across to Main Switch
      { from: 'res_p1', to: 'sw1', currentSourceId: 'bat1', path: [{ x: 11, y: 3 }, { x: 12, y: 3 }, { x: 12, y: 6 }, { x: 7.5, y: 6 }] },
      // Main Switch return to Battery bottom
      { from: 'sw1', to: 'bat1', currentSourceId: 'bat1', path: [{ x: 7.5, y: 6 }, { x: 3, y: 6 }, { x: 3, y: 4 }] },
    ],
    update: (components: CircuitComponent[]) => {
      const bat = components.find(comp => comp.id === 'bat1')!;
      const rs1 = components.find(comp => comp.id === 'res_s1')!;
      const rp1 = components.find(comp => comp.id === 'res_p1')!;
      const rp2 = components.find(comp => comp.id === 'res_p2')!;
      const sw = components.find(comp => comp.id === 'sw1')!;

      const isClosed = sw.value === 1;
      const rs1Val = Math.max(0.1, rs1.value || 1);
      const rp1Val = Math.max(0.1, rp1.value || 1);
      const rp2Val = Math.max(0.1, rp2.value || 1);

      const rp = (rp1Val * rp2Val) / (rp1Val + rp2Val);
      const rTotal = rs1Val + rp;

      const iTotal = isClosed ? bat.value / rTotal : 0;
      const vS1 = isClosed ? iTotal * rs1Val : 0;
      const vP = isClosed ? iTotal * rp : 0;
      const iP1 = isClosed ? vP / rp1Val : 0;
      const iP2 = isClosed ? vP / rp2Val : 0;

      return components.map(comp => {
        switch (comp.id) {
          case 'bat1':
            return { ...comp, current: iTotal, voltageDrop: bat.value };
          case 'sw1':
            return { ...comp, current: iTotal, voltageDrop: isClosed ? 0 : bat.value };
          case 'res_s1':
            return { ...comp, current: iTotal, voltageDrop: vS1 };
          case 'res_p1':
            return { ...comp, current: iP1, voltageDrop: vP };
          case 'res_p2':
            return { ...comp, current: iP2, voltageDrop: vP };
          default:
            return comp;
        }
      });
    },
  };
}
