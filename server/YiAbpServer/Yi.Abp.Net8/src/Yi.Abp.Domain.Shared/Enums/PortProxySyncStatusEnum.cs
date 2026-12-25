namespace Yi.Abp.Domain.Shared.Enums
{
    /// <summary>
    /// 转发规则与 Windows 系统的实时同步状态
    /// </summary>
    public enum PortProxySyncStatusEnum
    {
        /// <summary>
        /// 已启用且与系统规则一致（生效中）
        /// </summary>
        Active = 0,

        /// <summary>
        /// 已停用且系统中不存在
        /// </summary>
        Disabled = 1,

        /// <summary>
        /// 数据库已启用，但 Windows 系统中未生效
        /// </summary>
        MissingInSystem = 2,

        /// <summary>
        /// Windows 系统中存在相同监听，但转发目标与数据库不一致
        /// </summary>
        Mismatch = 3,

        /// <summary>
        /// 数据库已停用，但 Windows 系统中仍残留该监听规则
        /// </summary>
        ResidualInSystem = 4,

        /// <summary>
        /// 仅存在于 Windows 系统，尚未纳管到数据库
        /// </summary>
        Unmanaged = 5
    }
}
