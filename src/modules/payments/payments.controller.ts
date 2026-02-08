import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CheckPaymentStatusDto, InitiatePaymentDto } from './dto/payment.dto';
import { PaymentsService } from './payments.service';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('initiate')
  @ApiOperation({ summary: 'Initiate a new payment' })
  async initiatePayment(@Body() dto: InitiatePaymentDto) {
    const transactionId = await this.paymentsService.initiatePayment(dto);
    return { transactionId, status: 'INITIATED' };
  }

  @Get('status/:provider/:transactionId')
  @ApiOperation({ summary: 'Check payment status' })
  async checkStatus(
    @Param() params: CheckPaymentStatusDto,
  ) {
    const status = await this.paymentsService.checkPaymentStatus(
      params.transactionId,
      params.provider,
    );
    return { transactionId: params.transactionId, status };
  }

  @Post('cancel/:provider/:transactionId')
  @ApiOperation({ summary: 'Cancel a payment' })
  async cancelPayment(
    @Param() params: CheckPaymentStatusDto,
  ) {
    const success = await this.paymentsService.cancelPayment(
      params.transactionId,
      params.provider,
    );
    return { transactionId: params.transactionId, cancelled: success };
  }
}
