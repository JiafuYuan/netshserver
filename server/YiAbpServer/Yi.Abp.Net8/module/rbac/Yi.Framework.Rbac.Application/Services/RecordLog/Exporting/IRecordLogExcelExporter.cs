using Volo.Abp.DependencyInjection;
using Yi.Framework.Core.Helper;
using Yi.Framework.Rbac.Application.Contracts.Dtos.Menu;
using Yi.Framework.Rbac.Application.Contracts.Dtos.OperLog;

namespace Yi.Framework.Rbac.Application.Services.System.Exporting
{
    public interface IRecordLogExcelExporter : ITransientDependency
    {
        Task<FileDto> ExportOperationLogExcelToFile(List<OperationLogGetListOutputDto> list);
    }
}