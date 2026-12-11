import { CircuitModel, CircuitComponent } from '../types';

export const waterAnalogyCircuit: CircuitModel = {
  id: 'water-analogy',
  name: 'Water Circuit Analogy',
  description: 'Explore Ohm\'s Law, energy per coulomb (E = QV), charge flow (Q = It), and electrical power (P = IV = I²R = V²/R) in one hydraulic model.',
  metadata: {
    isWater: true,
    preserveWireDirection: true,
  },
  sqaNotes: `The Hydraulic (Water) Analogy — Connecting V, I, R, Power & Energy:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. WATER METAPHOR ↔ ELECTRICAL CIRCUIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Water Circuit              Electrical Circuit       Physical Meaning
------------------------------------------------------------------------
Water pump                 Battery / Power supply   Supplies energy
Pressure difference        Potential difference (V) Energy per unit charge
Water flow rate            Current (I)              Charge flowing per second
Pipe constriction          Resistance (R)           Opposition to flow
Flow meter                 Ammeter                  Measures flow rate
Pressure difference gauge  Voltmeter                Measures potential diff.
Control valve              Switch                   Opens or blocks flow

Key conservation idea:
Water is NOT consumed by the constriction, just as electrical charge is NOT consumed by a resistor. Energy is transferred, not charge lost.

(Note: Real hydraulic bars and L/s are not numerically equal to volts and amps; this simulation uses simplified 1:1 teaching scaling to highlight the mathematical relationships.)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. VOLTAGE, CURRENT, ENERGY & POWER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Voltage = energy per coulomb:
    E = Q × V        (1 V = 1 J/C)
  At 12 V, every coulomb transfers 12 J of energy.

• Current = charge per second:
    I = Q / t   →   Q = I × t
  At 2.00 A, 2 coulombs pass every point each second.

• Electrical Power = rate of energy transfer:
    E = I × t × V   →   P = E / t = I × V    (1 W = 1 J/s)
  At 12 V and 2 A:  P = 2 × 12 = 24 W (24 J every second, or 240 J in 10 s).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. HOW RESISTANCE FITS IN (P = I²R  vs  P = V²/R)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Combining P = I × V with Ohm's Law (V = I × R):
• Constant Current (I fixed):   P = I² × R
  Narrowing the pipe while forcing the same flow requires higher pump pressure → MORE power!
• Constant Voltage (V fixed):   P = V² / R
  Narrowing the pipe at fixed pump pressure reduces flow → LESS power!

Use the "Hold Constant: Voltage (V) | Current (I)" toggle in the Power & Energy Lab to see both curves live.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. CLASSROOM EXPERIMENTS (Start: 12 V, 6 Ω → 2 A, 24 W)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Experiment            V      R      I      Power
------------------------------------------------
Original circuit      12 V   6 Ω    2 A    24 W
Double voltage        24 V   6 Ω    4 A    96 W  (4× power!)
Double resistance     12 V   12 Ω   1 A    12 W  (½ power!)
Halve resistance      12 V   3 Ω    4 A    48 W  (2× power!)
Double V & double R   24 V   12 Ω   2 A    48 W  (same I, 2× power!)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. CLOSING THE VALVE (OPEN SWITCH)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
When you shut the valve, pump pressure stays at 12 V, but flow drops to 0 A:
    P = 12 V × 0 A = 0 W
A potential difference can exist without energy continuously transferring to a load.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. FIVE KEY QUANTITIES SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Voltage (V)     — energy transferred by each coulomb (J/C)
• Current (I)     — coulombs passing a point each second (C/s)
• Power (P)       — energy transferred each second (J/s or W)
• Resistance (R)  — opposition to the flow of charge (Ω)
• Energy (E)      — total energy transferred over time (J)`,
  components: [
    // Water Pump (Battery)
    {
      id: 'pump1',
      type: 'Battery',
      name: 'Water Pump (Vs)',
      value: 12.0,
      current: 2.0,
      voltageDrop: 12.0,
      metadata: {
        x: 2.6,
        y: 3.0,
        orientation: 'vertical',
        adjustable: true,
        min: 0,
        max: 24,
        step: 0.5,
        unit: 'V',
        labelPos: 'left',
        waterRole: 'pump',
      },
    },
    // Control Valve (Switch)
    {
      id: 'valve1',
      type: 'Switch',
      name: 'Control Valve (Open)',
      value: 1, // Open / Flowing by default
      current: 2.0,
      voltageDrop: 0,
      metadata: {
        x: 5.0,
        y: 1.2,
        orientation: 'horizontal',
        labelPos: 'top',
        waterRole: 'valve',
      },
    },
    // Flow Meter (Ammeter)
    {
      id: 'flowmeter1',
      type: 'Ammeter',
      name: 'Flow Meter (Current I)',
      value: 0,
      current: 2.0,
      voltageDrop: 0,
      metadata: {
        x: 7.6,
        y: 1.2,
        orientation: 'horizontal',
        labelPos: 'top',
        waterRole: 'flowmeter',
      },
    },
    // Pipe Constriction (Resistor) — label positioned to the left inside the loop to avoid colliding with the Pressure Gauge
    {
      id: 'constriction1',
      type: 'Resistor',
      name: 'Pipe Constriction (R)',
      value: 6.0,
      current: 2.0,
      voltageDrop: 12.0,
      metadata: {
        x: 9.5,
        y: 3.0,
        orientation: 'vertical',
        adjustable: true,
        min: 1,
        max: 20,
        step: 0.5,
        unit: 'Ω',
        labelPos: 'left',
        waterRole: 'constriction',
      },
    },
    // Pressure Gauge across Constriction (Voltmeter)
    {
      id: 'manometer1',
      type: 'Voltmeter',
      name: 'Pressure Gauge (ΔP)',
      value: 0,
      current: 0,
      voltageDrop: 12.0,
      metadata: {
        x: 11.2,
        y: 3.0,
        orientation: 'vertical',
        labelPos: 'right',
        waterRole: 'manometer',
      },
    },
  ],
  wirePaths: [
    // Pipe: Pump output up and across to Valve
    {
      from: 'pump1',
      to: 'valve1',
      currentSourceId: 'pump1',
      path: [{ x: 2.6, y: 3.0 }, { x: 2.6, y: 1.2 }, { x: 5.0, y: 1.2 }],
    },
    // Pipe: Valve across to Flow Meter
    {
      from: 'valve1',
      to: 'flowmeter1',
      currentSourceId: 'pump1',
      path: [{ x: 5.0, y: 1.2 }, { x: 7.6, y: 1.2 }],
    },
    // Pipe: Flow Meter across and down into Pipe Constriction
    {
      from: 'flowmeter1',
      to: 'constriction1',
      currentSourceId: 'pump1',
      path: [{ x: 7.6, y: 1.2 }, { x: 9.5, y: 1.2 }, { x: 9.5, y: 3.0 }],
    },
    // Pipe: Constriction output down and return across bottom to Pump intake
    {
      from: 'constriction1',
      to: 'pump1',
      currentSourceId: 'pump1',
      path: [{ x: 9.5, y: 3.0 }, { x: 9.5, y: 4.8 }, { x: 2.6, y: 4.8 }, { x: 2.6, y: 3.0 }],
    },

    // Manometer tap: High pressure side before constriction
    {
      from: 'constriction1',
      to: 'manometer1',
      currentSourceId: 'manometer1',
      path: [{ x: 9.5, y: 2.1 }, { x: 11.2, y: 2.1 }, { x: 11.2, y: 3.0 }],
    },
    // Manometer tap: Low pressure side after constriction
    {
      from: 'manometer1',
      to: 'constriction1',
      currentSourceId: 'manometer1',
      path: [{ x: 11.2, y: 3.0 }, { x: 11.2, y: 3.9 }, { x: 9.5, y: 3.9 }],
    },
  ],
  update: (components: CircuitComponent[]) => {
    const pump = components.find(c => c.id === 'pump1')!;
    const valve = components.find(c => c.id === 'valve1')!;
    const constriction = components.find(c => c.id === 'constriction1')!;

    const isOpen = valve.value === 1;
    const pressureDiff = pump.value || 0;
    const restriction = Math.max(0.5, constriction.value || 1);

    // I = V / R (Flow Rate = Pressure / Restriction)
    const flowRate = isOpen ? pressureDiff / restriction : 0;
    const deltaP = isOpen ? pressureDiff : 0;
    const valveDeltaP = isOpen ? 0 : pressureDiff;

    return components.map(c => {
      switch (c.id) {
        case 'pump1':
          return { ...c, current: flowRate, voltageDrop: pressureDiff };
        case 'valve1':
          return {
            ...c,
            name: isOpen ? 'Control Valve (Open)' : 'Control Valve (Shut)',
            current: flowRate,
            voltageDrop: valveDeltaP,
          };
        case 'flowmeter1':
          return { ...c, current: flowRate, voltageDrop: 0 };
        case 'constriction1':
          return { ...c, current: flowRate, voltageDrop: deltaP };
        case 'manometer1':
          return { ...c, current: 0, voltageDrop: deltaP };
        default:
          return c;
      }
    });
  },
};
