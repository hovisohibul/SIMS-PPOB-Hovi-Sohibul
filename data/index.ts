import { Client } from "@/config/client";

class ApiClient {
  auth = {
    post: (payload: IRegister) => Client.post("/registration", payload),
    login: (payload: ILogin) => Client.post("/login", payload),
    user: () => Client.get<IResUser>("/profile"),
  };
  service = {
    get: () => Client.get<IResService>("/services"),
  };
  banner = {
    get: () => Client.get<IResBanner>("/banner"),
  };
  balance = {
    get: () => Client.get<IResBalance>("/balance"),
    post: (payload: IFormBalance) => Client.post("/topup", payload),
  };
  transaction = {
    get: (param?: { offset?: number; limit?: number }) =>
      Client.get<IResTransaction>("/transaction/history", param),
    post: (payload: ITransaction) => Client.post("/transaction", payload),
  };
  upload = {
    upload: (file: File) =>
      Client.upload("/profile/image", {
        file,
      }),
  };
  profile = {
    update: (payload: IFormProfile) => Client.put("/profile/update", payload),
  };
}

export default new ApiClient();
