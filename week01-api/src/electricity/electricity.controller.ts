import { Controller, Get, Query } from '@nestjs/common';
import { ElectricityService, METER_TYPES } from './electricity.service.js';
import { parseChoice, parseInteger } from '../common/validation.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  // GET /electricity?units=200&type=residential
  @Get()
  calculate(@Query('units') units?: string, @Query('type') type?: string) {
    const u = parseInteger(units, 'units', 0);
    const t = parseChoice(type, 'type', METER_TYPES);
    return this.electricityService.calculate(u, t);
  }
}
