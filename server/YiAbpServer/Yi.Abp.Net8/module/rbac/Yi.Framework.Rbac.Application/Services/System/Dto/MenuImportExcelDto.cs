using MiniExcelLibs.Attributes;
using Yi.Framework.Rbac.Domain.Shared.Enums;

namespace Yi.Framework.Rbac.Application.Services.System.Dto
{
    public class MenuImportExcelDto
    {
        public Guid Id { get; set; }
        public Guid ParentId { get; set; }

        [ExcelColumnName("菜单名称")]
        public string MenuName { get; set; } = string.Empty;

        public MenuTypeEnum MenuType { get; set; } = MenuTypeEnum.Menu;

        [ExcelColumnName("菜单类型")]
        public string MenuTypeName { get; set; }

        [ExcelColumnName("路由路径")]
        public string? Router { get; set; }

        [ExcelColumnName("路由路径名称")]
        public string? RouterName { get; set; }

        [ExcelColumnName("组件路径")]
        public string? Component { get; set; }

        [ExcelColumnName("权限标识")]
        public string? PermissionCode { get; set; }

        [ExcelColumnName("菜单图标")]
        public string? MenuIcon { get; set; }

        [ExcelColumnName("链接")]
        public bool IsLink { get; set; }

        [ExcelColumnName("缓存")]
        public bool IsCache { get; set; }

        [ExcelColumnName("显示")]
        public bool IsShow { get; set; } = true;

        [ExcelColumnName("备注")]
        public string? Remark { get; set; }

        [ExcelColumnName("参数")]
        public string? Query { get; set; }


        [ExcelColumnName("排序")]
        public int OrderNum { get; set; }

        [ExcelColumnName("状态")]
        public bool State { get; set; }

    }
}