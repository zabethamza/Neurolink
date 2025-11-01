export class VitalRecord {
  id: string;
  user_id: string;
  timestamp: Date;
  heart_rate: number;
  spo2: number;
  temperature: number;
  blood_pressure_systolic: number;
  blood_pressure_diastolic: number;
  respiration_rate: number;
  hrv: number;
  ecg_waveform: JSON;
  device_id: string;
}
