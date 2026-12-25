import { http } from "@/utils/http";
import type { Result, ResultPage, ResultList } from "@/api/result";

/** 查询菜单下拉树结构 */
export const getMenuOption = menusource => {
  return http.request<ResultPage>("get", `/menu`, { params: menusource });
};

/** 查询菜单列表 */
export const getListMenu = query => {
  return http.request<ResultPage>("get", `/menu`, { params: query });
};

/** 查询菜单详细 */
export const getMenu = id => {
  return http.request<Result>("get", `/menu/${id}`, {});
};

/** 新增菜单 */
export const addMenu = data => {
  return http.request<Result>("post", `/menu`, { data });
};

/** 更新菜单 */
export const updateMenu = (id, data) => {
  return http.request<Result>("put", `/menu/${id}`, { data });
};

/** 删除菜单 */
export const delMenu = ids => {
  return http.request<Result>("delete", `/menu`, { params: { ids: ids } });
};

/** 导入菜单 */
export const importMenu = data => {
  return http.request<Result>("post", `/menu/menuImportExcel `, { data });
};

/** 导出菜单 */
export const getExportList = query => {
  return http.request<ResultList>("get", "/menu/getMenusToExcel", {
    params: query
  });
};

/** 下载模板 */
export const downloadModel = query => {
  return http.request<Result>(
    "get",
    `/commonFile/getTemplateFile`,
    {
      params: query
    },
    {
      responseType: "blob" // 或 'blob'
    }
  );
};

/** 获取文件 */
export const downloadFile = query => {
  return http.request<Result>("get", "/commonFile/downloadFile", {
    params: query,
    responseType: "blob"
  });
};