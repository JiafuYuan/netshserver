using Volo.Abp.DependencyInjection;
using Yi.Framework.Core.Helper;
using Yi.Framework.Rbac.Application.Contracts.Dtos.Menu;

namespace Yi.Framework.Rbac.Application.Services.System.Exporting
{
    public interface ISystemExcelExporter : ITransientDependency
    {
        Task<FileDto> ExportMenuExcelToFile(List<MenuGetListOutputDto> list);
    }
}