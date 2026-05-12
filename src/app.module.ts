import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { CalcModule } from './calc/calc.module';
import { FinanceModule } from './finance/finance.module';
import { Account } from './bank/entities/account.entity';
import { Loan } from './bank/entities/loan.entity';
import { BankModule } from './bank/bank.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:        'better-sqlite3',
      database:    'banco.db',
      entities:    [Account, Loan],
      synchronize: true,
    }),
    AuthModule,
    CalcModule,
    FinanceModule,
    BankModule,
  ],
})
export class AppModule {}