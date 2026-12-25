import { isAllEmpty } from "@pureadmin/utils";
import { useServerStoreHook } from "@/store/modules/server";

export function getFileUrl(fileId: string, tryPath: string): string {
  if (isAllEmpty(fileId)) {
    return tryPath;
  }
  return `${useServerStoreHook().getApiBaseUrl}/file/${fileId}`;
}
