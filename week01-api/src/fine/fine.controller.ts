import { Controller, Get, Query } from '@nestjs/common';
import { BOOK_TYPES, FineService } from './fine.service.js';
import { parseChoice, parseInteger } from '../common/validation.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  // GET /fine?days=8&type=general
  @Get()
  calculate(@Query('days') days?: string, @Query('type') type?: string) {
    const d = parseInteger(days, 'days', 0);
    const t = parseChoice(type, 'type', BOOK_TYPES);
    return this.fineService.calculate(d, t);
  }
}
