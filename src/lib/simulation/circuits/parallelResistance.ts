import { CircuitModel, CircuitComponent } from '../types';

export const parallelResistanceCircuit: CircuitModel = {
  id: 'parallel-resistance-calc',
  name: 'Parallel Resistance (3 Resistors)',
  description: 'Work out the total equivalent resistance of up to 3 resistors in parallel. Click individual branch switches to add or remove parallel paths and watch total resistance drop!',
  sqaNotes: `Finding Total Resistance in Parallel (3 Resistors):

Formula:
1 / R_T = 1 / R_1 + 1 / R_2 + 1 / R_3

Try toggling Switch 1, Switch 2, and Switch 3 one by one (with the Main Switch closed):
• Only Branch 1 closed (20 Ω):
  R_T = 20.00 Ω  →  I = 1.20 A
• Branches 1 & 2 closed (20 Ω || 20 Ω):
  1 / R_T = 1/20 + 1/20 = 2/20  →  R_T = 10.00 Ω  →  I = 2.40 A
• All 3 Branches closed (20 Ω || 20 Ω || 10 Ω):
  1 / R_T = 1/20 + 1/20 + 1/10 = 4/20  →  R_T = 5.00 Ω  →  I = 4.80 A

Key SQA National 5 Rule:
Adding another branch in parallel ALWAYS DECREASES the total resistance (providing another pathway for current), and the total resistance is ALWAYS smaller than the lowest individual connected resistor!

Adjust any resistor slider or click any branch switch to see how the total ohms and branch currents change in real time.`,
  metadata: {
    resistanceOnly: true,
    preserveWireDirection: true,
    calculateTotalResistance: (comps: CircuitComponent[]) => {
      const r1 = comps.find(c => c.id === 'res1')?.value || 1;
      const r2 = comps.find(c => c.id === 'res2')?.value || 1;
      const r3 = comps.find(c => c.id === 'res3')?.value || 1;
      const s1Closed = (comps.find(c => c.id === 'sw_b1')?.value ?? 1) === 1;
      const s2Closed = (comps.find(c => c.id === 'sw_b2')?.value ?? 1) === 1;
      const s3Closed = (comps.find(c => c.id === 'sw_b3')?.value ?? 1) === 1;

      let invTotal = 0;
      if (s1Closed) invTotal += 1 / r1;
      if (s2Closed) invTotal += 1 / r2;
      if (s3Closed) invTotal += 1 / r3;

      return invTotal > 0 ? 1 / invTotal : Infinity;
    }
  },
  components: [
    // Branch 1 (top)
    {
      id: 'sw_b1',
      type: 'Switch',
      name: 'Switch 1',
      value: 1,
      current: 0,
      voltageDrop: 0,
      metadata: { x: 5.5, y: 1.5, orientation: 'horizontal', labelPos: 'top' }
    },
    { 
      id: 'res1', 
      type: 'Resistor', 
      name: 'Resistor 1', 
      value: 20, 
      current: 0, 
      voltageDrop: 0, 
      metadata: { x: 8.5, y: 1.5, orientation: 'horizontal', adjustable: true, min: 1, max: 100, step: 1, unit: 'Ω', labelPos: 'top', resistanceOnly: true } 
    },

    // Branch 2 (middle)
    {
      id: 'sw_b2',
      type: 'Switch',
      name: 'Switch 2',
      value: 1,
      current: 0,
      voltageDrop: 0,
      metadata: { x: 5.5, y: 3.2, orientation: 'horizontal', labelPos: 'top' }
    },
    { 
      id: 'res2', 
      type: 'Resistor', 
      name: 'Resistor 2', 
      value: 20, 
      current: 0, 
      voltageDrop: 0, 
      metadata: { x: 8.5, y: 3.2, orientation: 'horizontal', adjustable: true, min: 1, max: 100, step: 1, unit: 'Ω', labelPos: 'top', resistanceOnly: true } 
    },

    // Branch 3 (bottom resistor branch)
    {
      id: 'sw_b3',
      type: 'Switch',
      name: 'Switch 3',
      value: 1,
      current: 0,
      voltageDrop: 0,
      metadata: { x: 5.5, y: 4.9, orientation: 'horizontal', labelPos: 'top' }
    },
    { 
      id: 'res3', 
      type: 'Resistor', 
      name: 'Resistor 3', 
      value: 10, 
      current: 0, 
      voltageDrop: 0, 
      metadata: { x: 8.5, y: 4.9, orientation: 'horizontal', adjustable: true, min: 1, max: 100, step: 1, unit: 'Ω', labelPos: 'top', resistanceOnly: true } 
    },

    // Bottom power rail
    { 
      id: 'bat1', 
      type: 'Battery', 
      name: 'Power Supply', 
      value: 24, 
      current: 0, 
      voltageDrop: 24, 
      metadata: { x: 5.5, y: 6.6, orientation: 'horizontal', adjustable: true, min: 0, max: 48, step: 1, unit: 'V', labelPos: 'bottom' } 
    },
    { 
      id: 'sw1', 
      type: 'Switch', 
      name: 'Main Switch', 
      value: 0, 
      current: 0, 
      voltageDrop: 24, 
      metadata: { x: 8.5, y: 6.6, orientation: 'horizontal', labelPos: 'bottom' } 
    },
  ],
  wirePaths: [
    // Left vertical busbar (segmented so inactive upper rails turn off)
    { from: 'bat1', to: 'sw_b3', currentSourceId: 'bat1', path: [{ x: 3, y: 6.6 }, { x: 3, y: 4.9 }] },
    { from: 'sw_b3', to: 'sw_b2', currentSourceId: 'res2', currentSourceIds: ['res1', 'res2'], path: [{ x: 3, y: 4.9 }, { x: 3, y: 3.2 }] },
    { from: 'sw_b2', to: 'sw_b1', currentSourceId: 'res1', path: [{ x: 3, y: 3.2 }, { x: 3, y: 1.5 }] },

    // Right vertical busbar (segmented so inactive upper rails turn off)
    { from: 'res1', to: 'res2', currentSourceId: 'res1', path: [{ x: 11, y: 1.5 }, { x: 11, y: 3.2 }] },
    { from: 'res2', to: 'res3', currentSourceId: 'res2', currentSourceIds: ['res1', 'res2'], path: [{ x: 11, y: 3.2 }, { x: 11, y: 4.9 }] },
    { from: 'res3', to: 'sw1', currentSourceId: 'bat1', path: [{ x: 11, y: 4.9 }, { x: 11, y: 6.6 }] },

    // Branch 1 (top)
    { from: 'sw_b1', to: 'sw_b1', currentSourceId: 'res1', path: [{ x: 3, y: 1.5 }, { x: 5.5, y: 1.5 }] },
    { from: 'sw_b1', to: 'res1', currentSourceId: 'res1', path: [{ x: 5.5, y: 1.5 }, { x: 8.5, y: 1.5 }] },
    { from: 'res1', to: 'res1', currentSourceId: 'res1', path: [{ x: 8.5, y: 1.5 }, { x: 11, y: 1.5 }] },

    // Branch 2 (middle)
    { from: 'sw_b2', to: 'sw_b2', currentSourceId: 'res2', path: [{ x: 3, y: 3.2 }, { x: 5.5, y: 3.2 }] },
    { from: 'sw_b2', to: 'res2', currentSourceId: 'res2', path: [{ x: 5.5, y: 3.2 }, { x: 8.5, y: 3.2 }] },
    { from: 'res2', to: 'res2', currentSourceId: 'res2', path: [{ x: 8.5, y: 3.2 }, { x: 11, y: 3.2 }] },

    // Branch 3 (bottom resistor branch)
    { from: 'sw_b3', to: 'sw_b3', currentSourceId: 'res3', path: [{ x: 3, y: 4.9 }, { x: 5.5, y: 4.9 }] },
    { from: 'sw_b3', to: 'res3', currentSourceId: 'res3', path: [{ x: 5.5, y: 4.9 }, { x: 8.5, y: 4.9 }] },
    { from: 'res3', to: 'res3', currentSourceId: 'res3', path: [{ x: 8.5, y: 4.9 }, { x: 11, y: 4.9 }] },

    // Bottom power rail with Battery and Main Switch (clockwise return: right to left)
    { from: 'sw1', to: 'sw1', currentSourceId: 'bat1', path: [{ x: 11, y: 6.6 }, { x: 8.5, y: 6.6 }] },
    { from: 'sw1', to: 'bat1', currentSourceId: 'bat1', path: [{ x: 8.5, y: 6.6 }, { x: 5.5, y: 6.6 }] },
    { from: 'bat1', to: 'bat1', currentSourceId: 'bat1', path: [{ x: 5.5, y: 6.6 }, { x: 3, y: 6.6 }] },
  ],
  update: (components) => {
    const r1 = components.find(c => c.id === 'res1')!;
    const r2 = components.find(c => c.id === 'res2')!;
    const r3 = components.find(c => c.id === 'res3')!;
    const sw_b1 = components.find(c => c.id === 'sw_b1')!;
    const sw_b2 = components.find(c => c.id === 'sw_b2')!;
    const sw_b3 = components.find(c => c.id === 'sw_b3')!;
    const bat = components.find(c => c.id === 'bat1')!;
    const sw1 = components.find(c => c.id === 'sw1')!;

    const mainClosed = sw1.value === 1;
    const s1Closed = sw_b1.value === 1;
    const s2Closed = sw_b2.value === 1;
    const s3Closed = sw_b3.value === 1;

    const r1Val = r1.value || 1;
    const r2Val = r2.value || 1;
    const r3Val = r3.value || 1;

    const i1 = mainClosed && s1Closed ? bat.value / r1Val : 0;
    const i2 = mainClosed && s2Closed ? bat.value / r2Val : 0;
    const i3 = mainClosed && s3Closed ? bat.value / r3Val : 0;
    const iTotal = i1 + i2 + i3;

    const anyBranchClosed = s1Closed || s2Closed || s3Closed;

    return components.map(c => {
      switch (c.id) {
        case 'bat1':
          return { ...c, current: iTotal, voltageDrop: bat.value };
        case 'sw1':
          return { ...c, current: iTotal, voltageDrop: mainClosed ? 0 : (anyBranchClosed ? bat.value : 0) };
        case 'sw_b1':
          return { ...c, current: i1, voltageDrop: mainClosed && !s1Closed ? bat.value : 0 };
        case 'sw_b2':
          return { ...c, current: i2, voltageDrop: mainClosed && !s2Closed ? bat.value : 0 };
        case 'sw_b3':
          return { ...c, current: i3, voltageDrop: mainClosed && !s3Closed ? bat.value : 0 };
        case 'res1':
          return { ...c, current: i1, voltageDrop: mainClosed && s1Closed ? bat.value : 0 };
        case 'res2':
          return { ...c, current: i2, voltageDrop: mainClosed && s2Closed ? bat.value : 0 };
        case 'res3':
          return { ...c, current: i3, voltageDrop: mainClosed && s3Closed ? bat.value : 0 };
        default:
          return c;
      }
    });
  }
};
