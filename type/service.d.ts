declare interface IService {
  service_code: string;
  service_name: string;
  service_icon: string;
  service_tariff: number;
}

declare interface IResService extends IResponse<IService[]> {}
