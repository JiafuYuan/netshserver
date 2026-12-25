# Netsh PortProxy Web 管理平台 (netshserver)

基于 .NET 8（ABP + SqlSugar）与 Vue 3（Pure Admin）实现的 Windows `netsh interface portproxy` 端口转发 Web 管理程序，数据库默认使用 PostgreSQL（数据库名 `netshdata`）。

## 主要功能

- **端口转发总览仪表盘**：展示配置规则总数、启用数、系统实时生效数、异常/待同步规则数、主机环境（管理员权限、`iphlpsvc` 状态、本机网卡 IP）。
- **转发规则管理**：支持 `v4tov4` / `v4tov6` / `v6tov4` / `v6tov6` 规则的增删改查、分组筛选、即时启停开关、命令实时预览、目标 TCP 连通性测试、单条/一键同步到系统、从系统导入未纳管规则。
- **系统实时转发**：实时执行 `netsh interface portproxy show` 解析当前 Windows 生效表与原始终端输出，支持纳管状态比对、一键导入与直接从系统移除。
- **转发执行日志**：记录每次 `netsh` 命令的执行时间、操作人、完整命令、退出码与输出详情。
- **基础权限管理**：保留 RBAC 用户、角色、菜单、部门及操作日志管理。

## 目录结构

- `server/YiAbpServer/Yi.Abp.Net8`：.NET 8 后端解决方案（`Yi.Abp.sln`）
- `web/RTK`：Vue 3 + TypeScript 前端工程
- `publish.ps1`：一键构建前端并发布 Windows x64 独立部署包脚本

## 快速运行

### 1. 修改数据库配置
编辑 `server/YiAbpServer/Yi.Abp.Net8/src/Yi.Abp.Web/appsettings.json` 中的 `DbConnOptions.Url`（默认数据库名 `netshdata`，首次启动自动建表并初始化种子数据）。

### 2. 启动后端（需管理员权限以执行 `netsh` 写入）
```powershell
dotnet run --project server/YiAbpServer/Yi.Abp.Net8/src/Yi.Abp.Web/Yi.Abp.Web.csproj
```
启动后访问 `http://localhost:19001`，默认管理员账号：`admin` / `123456`。

### 3. 前端开发模式
```powershell
cd web/RTK
pnpm install
pnpm dev
```

### 4. 一键打包发布
```powershell
.\publish.ps1
```
将在 `publish/netshserver` 生成独立部署目录及 `publish/netshserver-win-x64.zip`。
