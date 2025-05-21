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

import { http } from "@/utils/http";
import { ContentType, RequestParams } from "./httpClient";
import {
  SupervisionSupervisionConfigCreateConfigCreateData,
  SupervisionSupervisionConfigCreateConfigCreatePayload,
  SupervisionSupervisionConfigDeleteConfigCreateData,
  SupervisionSupervisionConfigDeleteConfigCreatePayload,
  SupervisionSupervisionConfigEditConfigCreateData,
  SupervisionSupervisionConfigEditConfigCreatePayload,
  SupervisionSupervisionConfigEditStatusCreateData,
  SupervisionSupervisionConfigEditStatusCreatePayload,
  SupervisionSupervisionConfigGetTitleListData,
  SupervisionSupervisionConfigIndexListData,
  SupervisionSupervisionConfigIndexListParams,
  SupervisionSupervisionExamineExamineReportCreateData,
  SupervisionSupervisionExamineExamineReportCreatePayload,
  SupervisionSupervisionExamineReviewListListData,
  SupervisionSupervisionExamineReviewListListParams,
  SupervisionSupervisionExamineReviewViewListData,
  SupervisionSupervisionExamineReviewViewListParams,
  SupervisionSupervisionReportCorrectionRecordListData,
  SupervisionSupervisionReportCorrectionRecordListParams,
  SupervisionSupervisionReportCorrectionReportCreateData,
  SupervisionSupervisionReportCorrectionReportCreatePayload,
  SupervisionSupervisionReportCreateReportCreateData,
  SupervisionSupervisionReportCreateReportCreatePayload,
  SupervisionSupervisionReportDeleteReportCreateData,
  SupervisionSupervisionReportDeleteReportCreatePayload,
  SupervisionSupervisionReportIndexListData,
  SupervisionSupervisionReportIndexListParams,
  SupervisionSupervisionReportReportListListData,
  SupervisionSupervisionReportReportListListParams,
  SupervisionSupervisionReportReportViewListData,
} from "./types";
export class Admin {
  /**
   * No description
   *
   * @name SupervisionSupervisionConfigIndexList
   * @summary 配置列表
   * @request GET:/admin/supervision.SupervisionConfig/index
   */
  supervisionSupervisionConfigIndexList = (
    query: SupervisionSupervisionConfigIndexListParams,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionConfigIndexListData>({
      url: `/admin/supervision.SupervisionConfig/index`,
      method: "GET",
      query: query,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionConfigCreateConfigCreate
   * @summary 创建配置
   * @request POST:/admin/supervision.SupervisionConfig/createConfig
   */
  supervisionSupervisionConfigCreateConfigCreate = (
    data: SupervisionSupervisionConfigCreateConfigCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionConfigCreateConfigCreateData>({
      url: `/admin/supervision.SupervisionConfig/createConfig`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionConfigEditConfigCreate
   * @summary 编辑配置
   * @request POST:/admin/supervision.SupervisionConfig/editConfig
   */
  supervisionSupervisionConfigEditConfigCreate = (
    data: SupervisionSupervisionConfigEditConfigCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionConfigEditConfigCreateData>({
      url: `/admin/supervision.SupervisionConfig/editConfig`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionConfigDeleteConfigCreate
   * @summary 删除配置
   * @request POST:/admin/supervision.SupervisionConfig/deleteConfig
   */
  supervisionSupervisionConfigDeleteConfigCreate = (
    data: SupervisionSupervisionConfigDeleteConfigCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionConfigDeleteConfigCreateData>({
      url: `/admin/supervision.SupervisionConfig/deleteConfig`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionConfigEditStatusCreate
   * @summary 修改状态
   * @request POST:/admin/supervision.SupervisionConfig/editStatus
   */
  supervisionSupervisionConfigEditStatusCreate = (
    data: SupervisionSupervisionConfigEditStatusCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionConfigEditStatusCreateData>({
      url: `/admin/supervision.SupervisionConfig/editStatus`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionConfigGetTitleList
   * @summary 检查项目筛选列表
   * @request GET:/admin/supervision.SupervisionConfig/getTitle
   */
  supervisionSupervisionConfigGetTitleList = (params: RequestParams = {}) =>
    http<SupervisionSupervisionConfigGetTitleListData>({
      url: `/admin/supervision.SupervisionConfig/getTitle`,
      method: "GET",
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportIndexList
   * @summary 数据上报模板列表
   * @request GET:/admin/supervision.SupervisionReport/index
   */
  supervisionSupervisionReportIndexList = (
    query: SupervisionSupervisionReportIndexListParams,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionReportIndexListData>({
      url: `/admin/supervision.SupervisionReport/index`,
      method: "GET",
      query: query,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportCreateReportCreate
   * @summary 数据上报创建
   * @request POST:/admin/supervision.SupervisionReport/createReport
   */
  supervisionSupervisionReportCreateReportCreate = (
    data: SupervisionSupervisionReportCreateReportCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionReportCreateReportCreateData>({
      url: `/admin/supervision.SupervisionReport/createReport`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportReportListList
   * @summary 数据上报列表
   * @request GET:/admin/supervision.SupervisionReport/reportList
   */
  supervisionSupervisionReportReportListList = (
    query: SupervisionSupervisionReportReportListListParams,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionReportReportListListData>({
      url: `/admin/supervision.SupervisionReport/reportList`,
      method: "GET",
      query: query,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportReportViewList
   * @summary 数据上报详情
   * @request GET:/admin/supervision.SupervisionReport/reportView
   */
  supervisionSupervisionReportReportViewList = (params: RequestParams = {}) =>
    http<SupervisionSupervisionReportReportViewListData>({
      url: `/admin/supervision.SupervisionReport/reportView`,
      method: "GET",
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportDeleteReportCreate
   * @summary 删除数据上报
   * @request POST:/admin/supervision.SupervisionReport/deleteReport
   */
  supervisionSupervisionReportDeleteReportCreate = (
    data: SupervisionSupervisionReportDeleteReportCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionReportDeleteReportCreateData>({
      url: `/admin/supervision.SupervisionReport/deleteReport`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportCorrectionReportCreate
   * @summary 数据上报整改
   * @request POST:/admin/supervision.SupervisionReport/correctionReport
   */
  supervisionSupervisionReportCorrectionReportCreate = (
    data: SupervisionSupervisionReportCorrectionReportCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionReportCorrectionReportCreateData>({
      url: `/admin/supervision.SupervisionReport/correctionReport`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionReportCorrectionRecordList
   * @summary 整改原因记录
   * @request GET:/admin/supervision.SupervisionReport/correctionRecord
   */
  supervisionSupervisionReportCorrectionRecordList = (
    query: SupervisionSupervisionReportCorrectionRecordListParams,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionReportCorrectionRecordListData>({
      url: `/admin/supervision.SupervisionReport/correctionRecord`,
      method: "GET",
      query: query,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionExamineReviewListList
   * @summary 上报审核列表
   * @request GET:/admin/supervision.SupervisionExamine/reviewList
   */
  supervisionSupervisionExamineReviewListList = (
    query: SupervisionSupervisionExamineReviewListListParams,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionExamineReviewListListData>({
      url: `/admin/supervision.SupervisionExamine/reviewList`,
      method: "GET",
      query: query,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionExamineReviewViewList
   * @summary 上报审核详情
   * @request GET:/admin/supervision.SupervisionExamine/reviewView
   */
  supervisionSupervisionExamineReviewViewList = (
    query: SupervisionSupervisionExamineReviewViewListParams,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionExamineReviewViewListData>({
      url: `/admin/supervision.SupervisionExamine/reviewView`,
      method: "GET",
      query: query,
    });
  /**
   * No description
   *
   * @name SupervisionSupervisionExamineExamineReportCreate
   * @summary 上报审核-审核
   * @request POST:/admin/supervision.SupervisionExamine/examineReport
   */
  supervisionSupervisionExamineExamineReportCreate = (
    data: SupervisionSupervisionExamineExamineReportCreatePayload,
    params: RequestParams = {},
  ) =>
    http<SupervisionSupervisionExamineExamineReportCreateData>({
      url: `/admin/supervision.SupervisionExamine/examineReport`,
      method: "POST",
      data: data,
      type: ContentType.FormData,
    });
}
