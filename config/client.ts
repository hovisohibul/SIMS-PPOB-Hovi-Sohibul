import { http } from "./http";
import { httpFile } from "./httpFile";

export class Client {
  static async get<T>(url: string, params?: unknown) {
    const response = await http.get<T>(url, { params });
    return response.data;
  }

  static async post<T>(url: string, payload: any, config?: any) {
    const response = await http.post<T>(url, payload, config);
    return response.data;
  }

  static async put<T>(url: string, payload: any, config?: any) {
    const response = await http.put<T>(url, payload, config);
    return response.data;
  }

  static async upload<T>(url: string, payload: any, config?: any) {
    const response = await httpFile.put<T>(url, payload, config);
    return response.data;
  }
}
