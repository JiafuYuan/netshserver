@echo off
setlocal enabledelayedexpansion

set PGPASSWORD=xyxl123
set PG_HOST=139.196.224.114
set PG_PORT=5432
set PG_USER=sugre
set PG_DB=yiabp
set BACKUP_DIR=C:\backups\postgres

for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /value ^| findstr "LocalDateTime"') do set "datetime=%%I"
set "TIMESTAMP=!datetime:~0,8!_!datetime:~8,6!"

set BACKUP_FILE=%BACKUP_DIR%\%PG_DB%_%TIMESTAMP%.dump

if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"

echo "%BACKUP_FILE%" Running...

"C:\Program Files\PostgreSQL\16\bin\pg_dump.exe" -h %PG_HOST% -p %PG_PORT% -U %PG_USER% -Fc -f "%BACKUP_FILE%" %PG_DB%

endlocal