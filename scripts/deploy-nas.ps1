<#
.SYNOPSIS
    构建 MacOs-Portfolio 并镜像部署至群晖/NAS Web 共享目录。
.DESCRIPTION
    默认执行类型检查、Vite 生产构建，并通过 robocopy 将 dist/ 目录镜像同步到 \\192.168.66.66\web。
.PARAMETER Target
    NAS Web 共享根目录，默认为 \\192.168.66.66\web。
.PARAMETER SubDir
    可选子目录（例如 portfolio），留空则部署到 Web 根目录。
.PARAMETER SkipBuild
    跳过 npm run typecheck 与 npm run build，直接部署现有 dist 目录。
.PARAMETER DryRun
    预演模式，仅输出同步计划但不实际修改 NAS 文件。
#>
[CmdletBinding()]
param(
    [string]$Target = "\\192.168.66.66\web",
    [string]$SubDir = "",
    [string[]]$PreserveDirs = @("math"),
    [switch]$SkipBuild,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$DistDir = Join-Path $ProjectRoot "dist"
$DestPath = if ([string]::IsNullOrWhiteSpace($SubDir)) {
    $Target.TrimEnd("\")
} else {
    Join-Path $Target.TrimEnd("\") $SubDir.Trim("\")
}

function Write-Step {
    param([string]$Message)
    Write-Host "`n==> $Message" -ForegroundColor Cyan
}

function Assert-LastExit {
    param([string]$StepName)
    if ($LASTEXITCODE -ne 0) {
        throw "$StepName 执行失败（退出码: $LASTEXITCODE）。"
    }
}

$stopwatch = [System.Diagnostics.Stopwatch]::StartNew()

try {
    Set-Location -Path $ProjectRoot

    # 若未显式传入 -Target，在交互式终端中允许用户自定义 NAS 地址（直接回车沿用默认值）
    if (-not $PSBoundParameters.ContainsKey("Target") -and [Environment]::UserInteractive -and -not [Console]::IsInputRedirected) {
        $inputTarget = Read-Host "请输入 NAS 共享地址或 IP (直接回车默认: $Target)"
        if (-not [string]::IsNullOrWhiteSpace($inputTarget)) {
            $trimmed = $inputTarget.Trim()
            if ($trimmed -notmatch "^\\\\") {
                # 若仅输入了 IP 或主机名（如 192.168.66.66），自动补全为 \\<IP>\web
                $Target = "\\$($trimmed.Trim('\'))\web"
            } else {
                $Target = $trimmed
            }
            $DestPath = if ([string]::IsNullOrWhiteSpace($SubDir)) {
                $Target.TrimEnd("\")
            } else {
                Join-Path $Target.TrimEnd("\") $SubDir.Trim("\")
            }
        }
    }

    Write-Step "1/4 检查运行环境与 NAS 共享连通性"
    if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
        throw "未检测到 npm，请先安装 Node.js 并配置环境变量。"
    }

    if (-not (Test-Path -Path $Target)) {
        throw "无法访问 NAS 共享路径: $Target 。请确认网络连通性，或先在资源管理器/终端执行 net use $Target 认证。"
    }
    Write-Host "    目标路径可达: $DestPath" -ForegroundColor Green

    if (-not $SkipBuild) {
        Write-Step "2/4 执行 TypeScript 类型检查与生产构建"
        & npm run typecheck
        Assert-LastExit "类型检查 (npm run typecheck)"

        & npm run build
        Assert-LastExit "生产构建 (npm run build)"
    } else {
        Write-Step "2/4 跳过构建（已指定 -SkipBuild）"
    }

    $distIndex = Join-Path $DistDir "index.html"
    if (-not (Test-Path -Path $distIndex)) {
        throw "未找到构建产物 $distIndex ，请先移除 -SkipBuild 重新构建。"
    }

    Write-Step "3/4 同步构建产物到 NAS Web 目录"
    if (-not (Test-Path -Path $DestPath)) {
        if ($DryRun) {
            Write-Host "    [DryRun] 将创建目标目录: $DestPath" -ForegroundColor Yellow
        } else {
            New-Item -ItemType Directory -Path $DestPath -Force | Out-Null
        }
    }

    $robocopyArgs = @(
        $DistDir,
        $DestPath,
        "/MIR",
        "/FFT",
        "/R:2",
        "/W:2",
        "/NP",
        "/NDL",
        "/NFL"
    )
    if ([string]::IsNullOrWhiteSpace($SubDir) -and $PreserveDirs.Count -gt 0) {
        $robocopyArgs += "/XD"
        $robocopyArgs += $PreserveDirs
    }
    if ($DryRun) {
        $robocopyArgs += "/L"
        Write-Host "    [DryRun] 预演模式，不会写入或删除 NAS 文件。" -ForegroundColor Yellow
    }

    & robocopy @robocopyArgs
    $rcCode = $LASTEXITCODE
    # robocopy 退出码 0-7 均代表成功（含文件复制与镜像清理），>= 8 才是失败
    if ($rcCode -ge 8) {
        throw "robocopy 同步失败（退出码: $rcCode）。"
    }

    Write-Step "4/4 校验部署结果"
    if (-not $DryRun) {
        $remoteIndex = Join-Path $DestPath "index.html"
        if (-not (Test-Path -Path $remoteIndex)) {
            throw "部署校验失败：未在目标目录检测到 index.html ($remoteIndex)。"
        }
        $fileCount = (Get-ChildItem -Path $DestPath -Recurse -File).Count
        Write-Host "    部署校验通过，目标目录共 $fileCount 个文件。" -ForegroundColor Green
    } else {
        Write-Host "    [DryRun] 预演校验完成，未执行实际写入。" -ForegroundColor Yellow
    }

    $stopwatch.Stop()
    $urlPath = if ([string]::IsNullOrWhiteSpace($SubDir)) { "" } else { "/$($SubDir.Trim('/'))" }
    Write-Host "`n部署流程完成！耗时: $([math]::Round($stopwatch.Elapsed.TotalSeconds, 2)) 秒" -ForegroundColor Green
    Write-Host "访问地址: http://192.168.66.66$urlPath" -ForegroundColor Green
    exit 0
} catch {
    $stopwatch.Stop()
    Write-Host "`n[错误] $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
