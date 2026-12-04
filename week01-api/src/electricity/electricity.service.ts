import { Injectable } from '@nestjs/common';
import { roundBaht } from '../common/validation.js';

// ค่าบริการรายเดือน (บาท)
const SERVICE_CHARGES = { residential: 40, business: 90 } as const;
export type MeterType = keyof typeof SERVICE_CHARGES;
export const METER_TYPES = Object.keys(SERVICE_CHARGES) as MeterType[];

const TIER1_UNITS = 150; // 150 หน่วยแรก
const TIER1_RATE = 3; //   หน่วยละ 3 บาท
const TIER2_RATE = 4; //   ส่วนที่เกิน หน่วยละ 4 บาท

@Injectable()
export class ElectricityService {
  calculate(units: number, type: MeterType) {
    const tier1 = Math.min(units, TIER1_UNITS);
    const tier2 = Math.max(0, units - TIER1_UNITS);
    const energyCharge = roundBaht(tier1 * TIER1_RATE + tier2 * TIER2_RATE);
    const serviceCharge = SERVICE_CHARGES[type];
    const total = roundBaht(energyCharge + serviceCharge);
    return { units, type, energyCharge, serviceCharge, total };
  }
}
