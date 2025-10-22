declare interface IBalance {
  balance: number;
}

declare interface IResBalance extends IResponse<IBalance> {}

declare interface IFormBalance {
  top_up_amount: number;
}
