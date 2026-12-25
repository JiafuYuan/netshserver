namespace Yi.Abp.Domain.Shared.Consts
{
    public static class PortProxyTypeConsts
    {
        public const string V4ToV4 = "v4tov4";
        public const string V4ToV6 = "v4tov6";
        public const string V6ToV4 = "v6tov4";
        public const string V6ToV6 = "v6tov6";

        public static readonly string[] All = new[]
        {
            V4ToV4,
            V4ToV6,
            V6ToV4,
            V6ToV6
        };

        public static string Normalize(string? proxyType)
        {
            var value = (proxyType ?? V4ToV4).Trim().ToLowerInvariant();
            if (!All.Contains(value))
            {
                throw new ArgumentException($"不支持的转发类型：{proxyType}，仅支持 v4tov4 / v4tov6 / v6tov4 / v6tov6");
            }
            return value;
        }
    }
}
