import { Injectable } from '@nestjs/common';
import { VitalRecord } from './vital-record.entity';

@Injectable()
export class VitalsService {
  private readonly vitals: VitalRecord[] = [];

  create(vital: VitalRecord): VitalRecord {
    this.vitals.push(vital);
    return vital;
  }
}
