using MiniExcelLibs;
using Yi.Framework.Core.AppFolders;
using Yi.Framework.Core.Helper;
using Yi.Framework.Rbac.Application.Contracts.Dtos.Menu;
using Yi.Framework.Rbac.Application.Services.System.Exporting;
using Yi.Framework.Rbac.Domain.Shared.Enums;

namespace Yi.Framework.Rbac.Application.Services.System.Exporting
{
    public class SystemExcelExporter : ISystemExcelExporter
    {
        /// <summary>
        /// 临时文件存储路径
        /// </summary>
        private readonly IAppFolders _appFolders;

        public SystemExcelExporter(IAppFolders appFolders)
        {
            _appFolders = appFolders;
        }

        /// <summary>
        /// 菜单
        /// </summary>
        /// <param name="list"></param>
        /// <returns></returns>
        public async Task<FileDto> ExportMenuExcelToFile(List<MenuGetListOutputDto> list)
        {
            var items = new List<Dictionary<string, object>>();
            foreach (var record in list)
            {
                items.Add(new Dictionary<string, object>()
                {
                    {"Id",record.Id },
                    {"ParentId",record.ParentId},
                    {"菜单名称", record.MenuName },
                    {"菜单类型", GetMenuTypeName(record.MenuType)},
                    {"路由路径", record.Router },
                    {"路由路径名称", record.RouterName },
                    {"组件路径", record.Component},
                    {"权限标识", record.PermissionCode},
                    {"菜单图标", record.MenuIcon},
                    {"链接", record.IsLink},
                    {"缓存", record.IsCache},
                    {"备注", record.Remark},
                    {"显示", record.IsShow},
                    {"状态", record.State},
                    {"参数", record.Query},
                    {"排序", record.OrderNum},
                });
            }
            // 确保临时目录存在
            if (!Directory.Exists(_appFolders.TempFileDownloadFolder))
            {
                Directory.CreateDirectory(_appFolders.TempFileDownloadFolder);
            }
            // 生成文件名和路径
            var fileFullName = $"菜单-{DateTime.Now:yyyy-MM-dd_HH-mm-ss-ffff}.xlsx";
            var filePath = Path.Combine(_appFolders.TempFileDownloadFolder, fileFullName);

            // 保存Excel文件
            await MiniExcel.SaveAsAsync(filePath, items);
            return new FileDto(filePath, MimeTypeNames.ApplicationVndOpenxmlformatsOfficedocumentSpreadsheetmlSheet);
        }

        public string GetMenuTypeName(MenuTypeEnum input)
        {
            string result = string.Empty;
            switch (input)
            {
                case MenuTypeEnum.Catalogue:
                    result = "目录";
                    break;
                case MenuTypeEnum.Menu:
                    result = "菜单";
                    break;
                case MenuTypeEnum.Component:
                    result = "组件";
                    break;
                default:
                    break;
            }
            return result;
        }
    }
}