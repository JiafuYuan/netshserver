using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.Runtime.InteropServices;
using Yi.Framework.SqlSugarCore.Abstractions;

namespace Yi.Abp.Web.Controllers
{
    public class BackupController
    {
        private readonly IConfiguration _configuration;
        private ISqlSugarDbContext _dbContext;
        public BackupController(IConfiguration configuration, ISqlSugarDbContext dbContext)
        {
            _configuration = configuration;
            _dbContext = dbContext;
        }

        [HttpGet("/api/backup/createBackupAsync")]
        public async Task CreateBackupAsync()
        {
            var scriptFileName = _configuration["RbacOptions:ScriptFileName"];

            if (RuntimeInformation.IsOSPlatform(OSPlatform.Windows))
            {
                await ExecuteBatFile(scriptFileName);
            }
            else
            {
                await ExecuteShellFile(scriptFileName);
            }
        }

        [HttpGet("/api/backup/createBackup")]
        public void  CreateBackup()
        {
            var scriptFileName = _configuration["RbacOptions:ScriptFileName"];

            if (RuntimeInformation.IsOSPlatform(OSPlatform.Windows))
            {
                Task.Run(()=> ExecuteBatFile(scriptFileName));
            }
            else
            {
                Task.Run(() => ExecuteShellFile(scriptFileName));
            }
        }

        public async Task ExecuteBatFile(string batFilePath)
        {
            var processInfo = new ProcessStartInfo
            {
                FileName = batFilePath,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
                WorkingDirectory = Path.GetDirectoryName(batFilePath)
            };

            using (var process = new Process { StartInfo = processInfo })
            {
                process.Start();
                string output = await process.StandardOutput.ReadToEndAsync();
                string error = await process.StandardError.ReadToEndAsync();
                await process.WaitForExitAsync();

                if (process.ExitCode != 0)
                {
                    throw new AbpException($"错误: {error}");
                }
            }
        }

        public async Task ExecuteShellFile(string shFilePath)
        {
            var processInfo = new ProcessStartInfo
            {
                FileName = "/bin/bash", // 指定 Bash 解释器
                Arguments = $"\"{shFilePath}\"", // 传递脚本路径（处理含空格的路径）
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
                WorkingDirectory = Path.GetDirectoryName(shFilePath)
            };

            using (var process = new Process { StartInfo = processInfo })
            {
                process.Start();
                string output = await process.StandardOutput.ReadToEndAsync();
                string error = await process.StandardError.ReadToEndAsync();
                await process.WaitForExitAsync();

                if (process.ExitCode != 0)
                {
                    throw new AbpException($"错误: {error}");
                }
            }
        }
    }
}
