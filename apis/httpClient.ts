/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import { CustomRequestOptions } from "@/interceptors/request";

export enum ContentType {
  Json = "application/json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}
export type RequestParams = any;
export class HttpClient {
  public instance: AxiosInstance;
  private format?: ResponseType;

  constructor() {}

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] = property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(key, isFileType ? formItem : this.stringifyFormItem(formItem));
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>(options: CustomRequestOptions) => {
    return new Promise<IResData<T>>((resolve, reject) => {
      uni.request({
        ...options,
        dataType: "json",
        //      url: import.meta.env.VITE_APP_BASE_API + options.url,
        // #ifndef MP-WEIXIN
        responseType: "json",
        // #endif
        // 响应成功
        success: (res) => {
          // 状态码 2xx，参考 axios 的设计
          if (res.statusCode >= 200 && res.statusCode < 300) {
            // 2.1 提取核心数据 res.data

            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            if (Number(res.data.code) === 1) {
              res.data.code = Number(res.data.code);
              resolve(res.data as IResData<T>);
            } else {
              uni.showToast({
                icon: "none",
                title: (res.data as IResData<T>).msg || "请求错误",
              });
              reject(res);
            }
          } else if (res.statusCode === 401) {
            uni.showModal({
              title: "提示",
              content: "身份信息已失效，请重新登录",
              showCancel: false,
              success: (res) => {
                if (res.confirm) {
                  uni.setStorageSync("user", "");
                  uni.navigateTo({ url: "/pages/login/login" });
                }
              },
            });
            // 401错误  -> 清理用户信息，跳转到登录页
            // userStore.clearUserInfo()
            // uni.navigateTo({ url: '/pages/login/login' })
            reject(res);
          } else {
            // 其他错误 -> 根据后端错误信息轻提示
            !options.hideErrorToast &&
              uni.showToast({
                icon: "none",
                title: (res.data as IResData<T>).msg || "请求错误",
              });
            reject(res);
          }
        },
        fail: (err) => {
          uni.showToast({
            icon: "none",
            title: "网络错误，换个网络试试",
          });
          reject(err);
        },
      });
    });
  };
}
