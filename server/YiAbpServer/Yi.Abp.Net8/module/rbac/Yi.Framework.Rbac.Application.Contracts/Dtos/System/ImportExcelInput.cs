using System.ComponentModel.DataAnnotations;

namespace Yi.Framework.Rbac.Application.Contracts.Dtos.System
{
    public class ImportExcelInput
    {
        /// <summary>
        /// 临时文件名称
        /// </summary>
        [Required]
        [MaxLength(400)]
        public string FileName { get; set; }
    }
}