import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VitalsModule } from './vitals/vitals.module';

@Module({
  imports: [VitalsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
