import {
  Controller, Get, Post,
  Body, Param, ParseIntPipe, UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../auth/api-key.guard';
import { BankService } from './bank.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { CreateLoanDto } from './dto/create-loan.dto';

@Controller('bank')
@UseGuards(ApiKeyGuard)
export class BankController {
  constructor(private bank: BankService) {}

  @Post('accounts')
  createAccount(@Body() dto: CreateAccountDto) {
    return this.bank.createAccount(dto);
  }

  @Get('accounts')
  findAccounts() {
    return this.bank.findAccounts();
  }

  @Post('accounts/:id/loans')
  createLoan(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateLoanDto,
  ) {
    return this.bank.createLoan(id, dto);
  }

  @Get('accounts/:id/loans')
  findLoans(@Param('id', ParseIntPipe) id: number) {
    return this.bank.findLoans(id);
  }
}
