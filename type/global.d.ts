declare interface IResponse<T> {
  data: T;
  success: boolean;
  message: string;
}
