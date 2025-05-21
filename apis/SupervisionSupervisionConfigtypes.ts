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

export interface SupervisionSupervisionConfigIndexListParams {
  /** 所属机构筛选 */
  main_department_id?: number;
  /** 检查项目筛选 */
  title?: string;
  /** 状态筛选(0:禁用,1启用) */
  status?: number;
  page?: string;
  limit?: string;
}

export type SupervisionSupervisionConfigIndexListData = object;

export interface SupervisionSupervisionConfigCreateConfigCreatePayload {
  /**
   * 所属机构id
   * @example ""
   */
  main_department_id?: string;
  /**
   * 所属机构名称
   * @example ""
   */
  main_department_name?: string;
  /**
   * 检查项目
   * @example ""
   */
  title?: string;
  /**
   * 内容json格式(content:内容,score权重分examined_content:考核内容;examined_standard:考核标准)
   * @example ""
   */
  note?: string;
  /**
   * 上报机构id(多个用逗号拼接)
   * @example ""
   */
  report_department_id?: string;
  /**
   * 上报机构名称(多个用逗号拼接)
   * @example ""
   */
  report_department_name?: string;
  /**
   * 上报岗位id(多个用逗号拼接)
   * @example ""
   */
  report_post_id?: string;
  /**
   * 上报岗位名称(多个用逗号拼接)
   * @example ""
   */
  report_post_name?: string;
  /**
   * 审核人id(多个用逗号拼接)
   * @example ""
   */
  reviewer_id?: string;
  /**
   * 审核人名称(多个用逗号拼接)
   * @example ""
   */
  reviewer_name?: string;
}

export type SupervisionSupervisionConfigCreateConfigCreateData = object;

export interface SupervisionSupervisionConfigEditConfigCreatePayload {
  /** @example "" */
  id?: string;
}

export type SupervisionSupervisionConfigEditConfigCreateData = object;

export interface SupervisionSupervisionConfigDeleteConfigCreatePayload {
  /** @example "" */
  id?: string;
}

export type SupervisionSupervisionConfigDeleteConfigCreateData = object;

export interface SupervisionSupervisionConfigEditStatusCreatePayload {
  /**
   * 数据id
   * @example ""
   */
  id?: string;
  /**
   * 0禁用1启用
   * @example ""
   */
  status?: string;
}

export type SupervisionSupervisionConfigEditStatusCreateData = object;

export type SupervisionSupervisionConfigGetTitleListData = object;

export interface SupervisionSupervisionReportIndexListParams {
  /** 检查项目筛选 */
  title?: string;
  page?: string;
  limit?: string;
}

export type SupervisionSupervisionReportIndexListData = object;

export interface SupervisionSupervisionReportCreateReportCreatePayload {
  /**
   * 配置管理id
   * @example ""
   */
  config_id?: string;
  /**
   * 检查项目名称
   * @example ""
   */
  title?: string;
  /**
   * 上报机构id
   * @example ""
   */
  report_department_id?: string;
  /**
   * 上报机构名称
   * @example ""
   */
  report_department_name?: string;
  /**
   * 审核人ID
   * @example ""
   */
  reviewer_id?: string;
  /**
   * 审核人名称
   * @example ""
   */
  reviewer_name?: string;
  /**
   * 子项数据(content:内容标题;examined_content:考核内容;examined_standard:考核标准;check_result:检查结果;score:权重分;self_score:自评得分;is_contain:是否包含此项(0:不包含1:包含)appendix:附件地址)
   * @example ""
   */
  note?: string[];
}

export type SupervisionSupervisionReportCreateReportCreateData = object;

export interface SupervisionSupervisionReportReportListListParams {
  /** 类型 0:待审核;1:整改,2:已审核 */
  status?: string;
  /** 创建日期开始 */
  start_date?: string;
  /** 创建日期结束 */
  end_date?: string;
  /** 上报人 */
  create_name?: string;
  /** 检查项目 */
  title?: string;
  /** 整改类型 1:新增2:整改 */
  check_status?: string;
}

export type SupervisionSupervisionReportReportListListData = object;

export type SupervisionSupervisionReportReportViewListData = object;

export interface SupervisionSupervisionReportDeleteReportCreatePayload {
  /**
   * 数据id
   * @example ""
   */
  id?: string;
}

export type SupervisionSupervisionReportDeleteReportCreateData = object;

export interface SupervisionSupervisionReportCorrectionReportCreatePayload {
  /**
   * 子项内容数据(self_score:自评得分,is_contain:是否包含,appendix:附件地址;correction_comments:整改结果;record_id:整改记录id)
   * @example ""
   */
  note?: string[];
}

export type SupervisionSupervisionReportCorrectionReportCreateData = object;

export interface SupervisionSupervisionReportCorrectionRecordListParams {
  /** 子项内容id */
  id?: string;
}

export type SupervisionSupervisionReportCorrectionRecordListData = object;

export interface SupervisionSupervisionExamineReviewListListParams {
  start_date?: string;
  end_date?: string;
  create_name?: string;
  title?: string;
}

export type SupervisionSupervisionExamineReviewListListData = object;

export interface SupervisionSupervisionExamineReviewViewListParams {
  id?: string;
}

export type SupervisionSupervisionExamineReviewViewListData = object;

export interface SupervisionSupervisionExamineExamineReportCreatePayload {
  /**
   * (examine_status:审核结果(1:整改;2:通过);correction_reason:整改原因;actual_score:实际得分;examine_opinion:审核意见)
   * @example ""
   */
  note?: string;
  /**
   * 主项数据id
   * @example ""
   */
  parent_id?: string;
}

export type SupervisionSupervisionExamineExamineReportCreateData = object;
