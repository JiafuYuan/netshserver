using SqlSugar;
using Volo.Abp;
using Volo.Abp.Auditing;
using Volo.Abp.Domain.Entities;
using Yi.Abp.Domain.Shared.Consts;

namespace Yi.Abp.Domain.Entities
{
    /// <summary>
    /// Windows Netsh 端口转发规则表
    /// </summary>
    [SugarTable("NetshPortProxyRule")]
    public class PortProxyRuleEntity : AggregateRoot<Guid>, ISoftDelete, IAuditedObject
    {
        public PortProxyRuleEntity()
        {
        }

        public PortProxyRuleEntity(Guid id) : base(id)
        {
        }

        [SugarColumn(IsPrimaryKey = true)]
        public override Guid Id { get; protected set; }

        /// <summary>
        /// 规则名称
        /// </summary>
        [SugarColumn(Length = 128)]
        public string Name { get; set; } = string.Empty;

        /// <summary>
        /// 分组名称
        /// </summary>
        [SugarColumn(Length = 64, IsNullable = true)]
        public string? GroupName { get; set; }

        /// <summary>
        /// 转发类型: v4tov4, v4tov6, v6tov4, v6tov6
        /// </summary>
        [SugarColumn(Length = 16)]
        public string ProxyType { get; set; } = PortProxyTypeConsts.V4ToV4;

        /// <summary>
        /// 监听地址 (如 192.168.8.107 或 0.0.0.0)
        /// </summary>
        [SugarColumn(Length = 128)]
        public string ListenAddress { get; set; } = "0.0.0.0";

        /// <summary>
        /// 监听端口 (1-65535)
        /// </summary>
        public int ListenPort { get; set; }

        /// <summary>
        /// 目标连接地址 (如 192.168.30.115)
        /// </summary>
        [SugarColumn(Length = 128)]
        public string ConnectAddress { get; set; } = string.Empty;

        /// <summary>
        /// 目标连接端口 (1-65535)
        /// </summary>
        public int ConnectPort { get; set; }

        /// <summary>
        /// 是否启用
        /// </summary>
        public bool IsEnabled { get; set; } = true;

        /// <summary>
        /// 排序号
        /// </summary>
        public int OrderNum { get; set; } = 0;

        /// <summary>
        /// 备注
        /// </summary>
        [SugarColumn(Length = 500, IsNullable = true)]
        public string? Remark { get; set; }

        public bool IsDeleted { get; set; }

        public DateTime CreationTime { get; set; } = DateTime.Now;

        public Guid? CreatorId { get; set; }

        public DateTime? LastModificationTime { get; set; }

        public Guid? LastModifierId { get; set; }
    }
}
