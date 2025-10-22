declare interface IBanner {
  banner_name: string;
  banner_image: string;
  description: string;
}

declare interface IResBanner extends IResponse<IBanner[]> {}
