export class CashoutBizaoResponseDto {
  meta: Meta;
  status: string;
  amount: string;
  'order-id': string;
  currency: string;
  reference: string;
  date: string;
  'country-code': string;
  state: string;
  user_msisdn: string;
  'intTransaction-id': string;
  'extTransaction-id': string;
  statusDescription: string;
}

class Meta {
  type: string;
  source: string;
  channel: string;
}
