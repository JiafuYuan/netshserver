import { http } from "@/utils/http";
import type { Result, ResultPage, ResultList } from "@/api/result";

/** 获取文件列表 */
export const getFileRecords = query => {
  return http.request<ResultPage>("get", "/fileRecord/getFileRecords", {
    params: query
  });
};

/** 查询文件详细 */
export const getFile = id => {
  return http.request<Result>("get", `/fileRecord/getFileRecordForEdit`, {
    params: {
      id
    }
  });
};

/** 新增文件记录 */
export const addFileRecord = data => {
  return http.request<Result>("post", `/fileRecord/createFileRecord`, { data });
};

/** 修改文件记录 */
export const updateFile = data => {
  return http.request<Result>("put", `/fileRecord/updateFileRecord`, {
    data
  });
};

/** 删除文件记录 */
export const delFile = id => {
  return http.request<Result>("delete", `/fileRecord/deleteFileRecord`, {
    params: {
      id
    }
  });
};

/** 修改文件启用状态 */
export const changeFileStatus = data => {
  return http.request<Result>(
    "post",
    `/fileRecord/changeFileRecordActiveStatus`,
    { data }
  );
};

/** 上传文件 */
export const uploadFile = data => {
  return http.request<Result>(
    "post",
    "/fileRecord/uploadFile",
    {
      data
    },
    {
      headers: { "Content-Type": "multipart/form-data" }
    }
  );
};

/** 下载文件 */
export const downloadFile = url => {
  return http.request<Result>("get", url, {
    responseType: "blob"
  });
};
