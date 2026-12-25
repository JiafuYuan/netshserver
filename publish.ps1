<#
.SYNOPSIS
  一键构建前端并打包发布 Windows x64 独立部署包（含内置前端与管理员启动脚本）。
#>
param(
    [switch]$SkipFrontend,
    [switch]$FrameworkDependent
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$webDir = Join-Path $root "web\RTK"
$serverProj = Join-Path $root "server\YiAbpServer\Yi.Abp.Net8\src\Yi.Abp.Web\Yi.Abp.Web.csproj"
$wwwrootDir = Join-Path $root "server\YiAbpServer\Yi.Abp.Net8\src\Yi.Abp.Web\wwwroot"
$publishRoot = Join-Path $root "publish"
$outDir = Join-Path $publishRoot "netshserver"
$zipPath = Join-Path $publishRoot "netshserver-win-x64.zip"

if (-not $SkipFrontend) {
    Write-Host "[1/4] 构建前端 (pnpm build)..." -ForegroundColor Cyan
    Push-Location $webDir
    try {
        $env:NODE_OPTIONS = "--max-old-space-size=8192"
        pnpm build
    }
    finally {
        Pop-Location
    }

    Write-Host "[2/4] 同步前端产物到后端 wwwroot..." -ForegroundColor Cyan
    $distDir = Join-Path $webDir "dist"
    Get-ChildItem $wwwrootDir -ErrorAction SilentlyContinue | Where-Object { $_.Name -ne "server" } | Remove-Item -Recurse -Force
    Copy-Item -Path (Join-Path $distDir "*") -Destination $wwwrootDir -Recurse -Force
}

Write-Host "[3/4] 发布后端 Release (win-x64)..." -ForegroundColor Cyan
if (Test-Path $outDir) { Remove-Item $outDir -Recurse -Force }
$selfContained = if ($FrameworkDependent) { "false" } else { "true" }
dotnet publish $serverProj -c Release -r win-x64 --self-contained $selfContained -o $outDir /p:DebugType=None /p:DebugSymbols=false

# 生成启动脚本
@"
@echo off
chcp 65001 >nul
:: 自动请求管理员权限以支持 netsh interface portproxy 写入
net session >nul 2>&1
if %errorLevel% neq 0 (
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)
cd /d "%~dp0"
echo 正在以管理员身份启动 Netsh 端口转发管理服务...
echo 访问地址: http://localhost:19001  (默认账号: admin / 123456)
Yi.Abp.Web.exe
pause
"@ | Set-Content -Path (Join-Path $outDir "启动服务(管理员).bat") -Encoding UTF8

Write-Host "[4/4] 压缩发布包 -> $zipPath" -ForegroundColor Cyan
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path (Join-Path $outDir "*") -DestinationPath $zipPath -CompressionLevel Optimal

Write-Host "发布完成！" -ForegroundColor Green
Write-Host "发布目录: $outDir"
Write-Host "压缩包:   $zipPath"
