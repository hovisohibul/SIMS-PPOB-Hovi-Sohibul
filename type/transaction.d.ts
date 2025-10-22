declare interface ITransaction {
  service_code: string;
}

declare interface IAllTransaction {
  invoice_number: string;
  transaction_type: string;
  description: string;
  total_amount: number;
  created_on: string;
}

declare interface IItemTransaction {
  offset: number;
  limit: number;
  records: IAllTransaction[];
}

declare interface IResTransaction extends IResponse<IItemTransaction> {}
