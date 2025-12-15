export class PayinIntouchDto {
  idFromClient: string;
  serviceCode: string;
  amount: number;
  recipientNumber: string;
  callback: string;
  additionnalInfos: additionnalInfos;
  operator?: string;
  receiverNumber?: string;
  country: string;
  senderOperateur?: string;
  receiverOperateur?: string;
  payFees?: boolean;
}

class additionnalInfos {
  recipientEmail: string;
  recipientFirstName: string;
  recipientLastName: string;
  destinataire?: string;
  otp?: string;
  partner_name?: string;
  return_url?: string;
  cancel_url?: string;
}
