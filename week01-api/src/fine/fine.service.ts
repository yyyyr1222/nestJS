import { Injectable } from '@nestjs/common';
import { roundBaht } from '../common/validation.js';

// อัตราค่าปรับต่อวัน (บาท)
const RATES = { general: 5, reserve: 20, reference: 50 } as const;
export type BookType = keyof typeof RATES;
export const BOOK_TYPES = Object.keys(RATES) as BookType[];

const GRACE_DAYS = 3; // ผ่อนผันสามวันแรก
const MAX_FINE = 500; // ค่าปรับสูงสุดต่อหนึ่งรายการ

@Injectable()
export class FineService {
  calculate(days: number, type: BookType) {
    const chargeableDays = Math.max(0, days - GRACE_DAYS);
    const rate = RATES[type];
    const total = roundBaht(Math.min(chargeableDays * rate, MAX_FINE));
    return { days, type, chargeableDays, rate, total };
  }
}
