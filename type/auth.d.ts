declare interface IRegister {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
}

declare interface ILogin {
  email: string;
  password: string;
}

declare interface IUser {
  email: string;
  first_name: string;
  last_name: string;
  profile_image: string;
}

declare interface IResUser extends IResponse<IUser> {}
