using Volo.Abp.DependencyInjection;

namespace Yi.Framework.Core.AppFolders
{
    public class AppFolders : IAppFolders, ISingletonDependency
    {
        public string ImagesFolder { get; set; } = string.Empty;
        public string SampleProfileImagesFolder { get; set; } = string.Empty;
        public string WebLogsFolder { get; set; } = string.Empty;
        public string TempFileUploadFolder { get; set; } = string.Empty;
        public string TempFileDownloadFolder { get; set; } = string.Empty;
        public string TemplateFolder { get; set; } = string.Empty;
        public string ResourceFileFolder { get; set; } = string.Empty;
        public string FileRecordFullFolder { get; set; } = string.Empty;
        public string FileRecordFolder { get; set; } = string.Empty;
    }
}
