import { Controller, Post, Body } from '@nestjs/common';
import { VitalsService } from './vitals.service';
import { VitalRecord } from './vital-record.entity';

@Controller('vitals')
export class VitalsController {
  constructor(private readonly vitalsService: VitalsService) {}

  @Post()
  create(@Body() vitalRecord: VitalRecord): VitalRecord {
    return this.vitalsService.create(vitalRecord);
  }
}
