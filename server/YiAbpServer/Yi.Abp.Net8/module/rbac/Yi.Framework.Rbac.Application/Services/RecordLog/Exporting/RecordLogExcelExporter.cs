using MiniExcelLibs;
using Yi.Framework.Core.AppFolders;
using Yi.Framework.Core.Helper;
using Yi.Framework.Rbac.Application.Contracts.Dtos.OperLog;
using Yi.Framework.Rbac.Application.Services.System.Exporting;
using Yi.Framework.Rbac.Domain.Shared.OperLog;

namespace Yi.Framework.Rbac.Application.Services.RecordLog.Exporting
{
    public class RecordLogExcelExporter : IRecordLogExcelExporter
    {
        /// <summary>
        /// 临时文件存储路径
        /// </summary>
        private readonly IAppFolders _appFolders;

        public RecordLogExcelExporter(IAppFolders appFolders)
        {
            _appFolders = appFolders;
        }

        /// <summary>
        /// 菜单
        /// </summary>
        /// <param name="list"></param>
        /// <returns></returns>
        public async Task<FileDto> ExportOperationLogExcelToFile(List<OperationLogGetListOutputDto> list)
        {
            var items = new List<Dictionary<string, object>>();
            foreach (var record in list)
            {
                items.Add(new Dictionary<string, object>()
                {
                    {"序号",record.Id },
                    {"所属模块",record.Title},
                    {"请求方法", record.RequestMethod },
                    {"操作类型", GetOperTypeName(record.OperType)},
                    {"操作人员", record.OperUser },
                    {"操作IP", record.OperIp },
                    {"操作地点", record.OperLocation},
                    {"请求接口", record.Method},
                    {"请求体", record.RequestParam},
                    {"响应体", record.RequestResult},
                    {"创建时间", record.CreationTime.ToString()},
                });
            }
            // 确保临时目录存在
            if (!Directory.Exists(_appFolders.TempFileDownloadFolder))
            {
                Directory.CreateDirectory(_appFolders.TempFileDownloadFolder);
            }
            // 生成文件名和路径
            var fileFullName = $"操作日志-{DateTime.Now:yyyy-MM-dd_HH-mm-ss-ffff}.xlsx";
            var filePath = Path.Combine(_appFolders.TempFileDownloadFolder, fileFullName);

            // 保存Excel文件
            await MiniExcel.SaveAsAsync(filePath, items);
            return new FileDto(filePath, MimeTypeNames.ApplicationVndOpenxmlformatsOfficedocumentSpreadsheetmlSheet);
        }

        public string GetOperTypeName(OperEnum type) {
            string result = "";
            switch (type) {
                case OperEnum.Insert:
                    result = "Insert";
                    break;
                case OperEnum.Update:
                    result = "Update";
                    break;
                case OperEnum.Delete:
                    result = "Delete";
                    break;
                case OperEnum.Auth:
                    result = "Auth";
                    break;
                case OperEnum.Export:
                    result = "Export";
                    break;
                case OperEnum.Import:
                    result = "Import";
                    break;
                case OperEnum.ForcedOut:
                    result = "ForcedOut";
                    break;
                case OperEnum.GenerateCode:
                    result = "GenerateCode";
                    break;
                case OperEnum.ClearData:
                    result = "ClearData";
                    break;
                default:
                    break;
            }
            return result;
        }
    }
}