import { BadRequestException } from '@nestjs/common';

// ค่าจาก query string เป็นข้อความเสมอ จึงต้องแปลงและตรวจก่อนนำไปคำนวณ
// รูปแบบที่ยอมรับ: 10, -3, 2.5, .5 (ไม่รับ 0x10, 1e3, Infinity, ค่าว่าง)
const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)$/;

/** แปลงเป็นจำนวนจริง หากไม่ส่งมา/ว่าง/ไม่ใช่ตัวเลข จะตอบ 400 */
export function parseNumber(value: unknown, name: string): number {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException(`${name} ต้องระบุเป็นตัวเลข`);
  }
  const text = value.trim();
  if (!DECIMAL.test(text)) {
    throw new BadRequestException(`${name} ต้องเป็นตัวเลข`);
  }
  const num = Number(text);
  if (!Number.isFinite(num)) {
    throw new BadRequestException(`${name} ต้องเป็นตัวเลข`);
  }
  return num;
}

/** แปลงเป็นจำนวนเต็มที่ไม่ต่ำกว่า min (ค่าเริ่มต้น 0) */
export function parseInteger(value: unknown, name: string, min = 0): number {
  const num = parseNumber(value, name);
  if (!Number.isSafeInteger(num)) {
    throw new BadRequestException(`${name} ต้องเป็นจำนวนเต็ม`);
  }
  if (num < min) {
    throw new BadRequestException(`${name} ต้องเป็นจำนวนเต็มตั้งแต่ ${min} ขึ้นไป`);
  }
  return num;
}

/** ตรวจว่าค่าอยู่ในรายการที่กำหนด */
export function parseChoice<T extends string>(
  value: unknown,
  name: string,
  allowed: readonly T[],
): T {
  if (
    typeof value !== 'string' ||
    !(allowed as readonly string[]).includes(value)
  ) {
    throw new BadRequestException(
      `${name} ต้องเป็นหนึ่งใน ${allowed.join(', ')}`,
    );
  }
  return value as T;
}

/** ปัดเป็นจำนวนเต็มบาท โดยปัดเศษตั้งแต่ครึ่งขึ้นไปขึ้น */
export function roundBaht(amount: number): number {
  return Math.round(amount);
}
