import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CalcService } from "./calc.service";
import { CalcController } from "./calc.controller";

@Module({
  imports:     [AuthModule],
  controllers: [CalcController],
  providers:   [CalcService],
})
export class CalcModule {}