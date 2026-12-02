@echo off
chcp 936 >nul
setlocal enabledelayedexpansion
set "CLOUD=%~dp0"
set "HB="
for /f "delims=" %%h in ('type "%CLOUD%guard.heartbeat" 2^>nul') do set HB=%%h
if not defined HB goto START_WD
for /f %%t in ('powershell -NoProfile -Command "[DateTimeOffset]::Now.ToUnixTimeSeconds()"') do set T=%%t
set /a D=%T%-%HB%
if %D% lss 150 exit /b 0
:START_WD
start "" /min cmd /c ""%CLOUD%‘∆∂À ÿª§.cmd" /watchdog"
exit /b 0