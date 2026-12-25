using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Entities;
using Yi.Framework.Core.Helper;
using Yi.Framework.Ddd.Application.Contracts;
using Yi.Framework.Rbac.Application.Contracts.Dtos.Menu;
using Yi.Framework.Rbac.Application.Contracts.Dtos.System;

namespace Yi.Framework.Rbac.Application.Contracts.IServices
{
    /// <summary>
    /// Menu服务抽象
    /// </summary>
    public interface IMenuService : IYiCrudAppService<MenuGetOutputDto, MenuGetListOutputDto, Guid, MenuGetListInputVo, MenuCreateInputVo, MenuUpdateInputVo>
    {
        Task<List<MenuTree>> GetTreeRoleIdAsync(Guid roleId);

        Task<FileDto> GetListToExcel(MenuGetListInputVo input);

        Task MenuImportExcel(ImportExcelInput input);
        //Task<bool> Delete(Guid menuId);
    }
}
