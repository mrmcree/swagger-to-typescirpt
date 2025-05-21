/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/* eslint-disable */
// @ts-ignore
import { CustomRequestOptions } from "@/interceptors/request";
import request from "@/utils/request";

/* eslint-disable */
// @ts-ignore

// shouye 模块接口
/**
 * No description *
 * @tags 首页
 * @name IndexIndexList
 * @summary 初始用户数据
 * @request GET:/admin/index/index */
export async function indexIndexList({
  options,
}: {
  options?: CustomRequestOptions;
}) {
  return request<IndexIndexListData>("/admin/index/index", {
    method: "GET",
    ...(options || {}),
  });
}
/**
 * No description *
 * @tags 首页
 * @name IndexLoginCreate
 * @summary 登录
 * @request POST:/admin/index/login */
export async function indexLoginCreate({
  body,
  options,
}: {
  body: IndexLoginCreatePayload;
  options?: CustomRequestOptions;
}) {
  const formData = new FormData();
  Object.keys(body).forEach((ele) => {
    const item = (body as { [key: string]: any })[ele];
    if (item !== undefined && item !== null) {
      if (typeof item === "object" && !(item instanceof File)) {
        if (item instanceof Array) {
          item.forEach((f) => formData.append(ele, f || ""));
        } else {
          formData.append(ele, JSON.stringify(item));
        }
      } else {
        formData.append(ele, item);
      }
    }
  });
  return request<IndexLoginCreateData>("/admin/index/login", {
    method: "POST",
    headers: {
      "Content-Type": "multipart/form-data",
    },
    data: formData,
    ...(options || {}),
  });
}
