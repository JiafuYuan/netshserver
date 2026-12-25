import { http } from "@/utils/http";
import type { ResultPage, ResultList, Result } from "@/api/result";

/** 查询操作日志列表 */
export const getOperLoglist = (query?: object) => {
  return http.request<ResultPage>("get", "/operation-log", { params: query });
};

/** 导出操作日志列表 */
export const exportOperLoglist = query => {
  return http.request<ResultList>(
    "get",
    "/operationLog/getoperationLogToExcel",
    {
      params: query
    },
    // {
    //   responseType: "blob" // 或 'blob'
    // }
  );
};

/** 获取文件 */
export const downloadFile = query => {
  return http.request<Result>("get", "/commonFile/downloadFile", {
    params: query,
    responseType: "blob"
  });
};

