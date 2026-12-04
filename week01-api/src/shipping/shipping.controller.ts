import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ShippingService, ZONES } from './shipping.service.js';
import { parseChoice, parseNumber } from '../common/validation.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  // GET /shipping?weight=2.5&zone=north
  @Get()
  calculate(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    const w = parseNumber(weight, 'weight');
    if (w <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }
    const z = parseChoice(zone, 'zone', ZONES);
    return this.shippingService.calculate(w, z);
  }
}
