using SqlSugar;
using Volo.Abp.Domain.Entities;

namespace Yi.Abp.Domain.Entities
{
    /// <summary>
    /// Netsh 端口转发命令执行日志表
    /// </summary>
    [SugarTable("NetshPortProxyLog")]
    public class PortProxyLogEntity : Entity<Guid>
    {
        public PortProxyLogEntity()
        {
        }

        public PortProxyLogEntity(Guid id) : base(id)
        {
        }

        [SugarColumn(IsPrimaryKey = true)]
        public override Guid Id { get; protected set; }

        /// <summary>
        /// 关联规则 ID（可选）
        /// </summary>
        [SugarColumn(IsNullable = true)]
        public Guid? RuleId { get; set; }

        /// <summary>
        /// 操作类型：Add / Update / Delete / Enable / Disable / Apply / ApplyAll / ImportFromSystem / DeleteSystemRule
        /// </summary>
        [SugarColumn(Length = 32)]
        public string Action { get; set; } = string.Empty;

        /// <summary>
        /// 执行的完整 netsh 命令
        /// </summary>
        [SugarColumn(Length = 512)]
        public string Command { get; set; } = string.Empty;

        /// <summary>
        /// 是否执行成功
        /// </summary>
        public bool IsSuccess { get; set; }

        /// <summary>
        /// 进程退出码
        /// </summary>
        public int ExitCode { get; set; }

        /// <summary>
        /// 标准输出
        /// </summary>
        [SugarColumn(ColumnDataType = StaticConfig.CodeFirst_BigString, IsNullable = true)]
        public string? Output { get; set; }

        /// <summary>
        /// 错误输出
        /// </summary>
        [SugarColumn(ColumnDataType = StaticConfig.CodeFirst_BigString, IsNullable = true)]
        public string? ErrorMessage { get; set; }

        /// <summary>
        /// 操作人
        /// </summary>
        [SugarColumn(Length = 64, IsNullable = true)]
        public string? OperatorName { get; set; }

        /// <summary>
        /// 执行时间
        /// </summary>
        public DateTime CreationTime { get; set; } = DateTime.Now;
    }
}
