namespace Yi.Framework.Core.AppFolders
{
    public interface IAppFolders
    {
        string ImagesFolder { get; set; }
        string SampleProfileImagesFolder { get; }
        string WebLogsFolder { get; set; }
        string TempFileUploadFolder { get; set; }
        string TempFileDownloadFolder { get; set; }
        string TemplateFolder { get; set; }
        string ResourceFileFolder { get; set; }
        string FileRecordFullFolder { get; set; }
        string FileRecordFolder { get; set; }
    }
}
