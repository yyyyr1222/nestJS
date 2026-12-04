import { Injectable } from '@nestjs/common';
import { roundBaht } from '../common/validation.js';

// ค่าบริการตามพื้นที่ (บาท)
const ZONE_FEES = { bangkok: 0, north: 10, south: 25 } as const;
export type Zone = keyof typeof ZONE_FEES;
export const ZONES = Object.keys(ZONE_FEES) as Zone[];

const FIRST_KG_FEE = 50; // กิโลกรัมแรก(50)
const EXTRA_KG_FEE = 18; // ส่วนที่เกิน กิโลกรัมละ(18)

@Injectable()
export class ShippingService {
  calculate(weight: number, zone: Zone) {
    // ส่วนที่เกิน 1 กก. ปัดขึ้นเป็นกิโลกรัม
    const extraKg = Math.max(0, Math.ceil(weight - 1));
    const baseFee = FIRST_KG_FEE + extraKg * EXTRA_KG_FEE;
    const zoneFee = ZONE_FEES[zone];
    const total = roundBaht(baseFee + zoneFee);
    return { weight, zone, baseFee, zoneFee, total };
  }
}
