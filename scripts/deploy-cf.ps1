<#
.SYNOPSIS
    构建 MacOs-Portfolio 并发布至 Cloudflare Pages。
.PARAMETER ProjectName
    Cloudflare Pages 项目名称，默认为 kikock-os。
.PARAMETER Branch
    目标部署分支，默认为 main（生产环境）。
.PARAMETER SkipBuild
    跳过本地类型检查与 Vite 构建，直接部署现有 dist 目录。
#>
[CmdletBinding()]
param(
    [string]$ProjectName = "kikock-portfolio",
    [string]$Branch = "main",
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$DistDir = Join-Path $ProjectRoot "dist"

function Write-Step {
    param([string]$Message)
    Write-Host "`n==> $Message" -ForegroundColor Cyan
}

try {
    Set-Location -Path $ProjectRoot

    Write-Step "1/3 检查 Cloudflare Wrangler 授权状态"
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    $whoamiOut = (& npx --yes wrangler whoami 2>&1) -join "`n"
    $authExit = $LASTEXITCODE
    $ErrorActionPreference = $prevEap

    if ($authExit -ne 0 -or $whoamiOut -match "not authenticated") {
        Write-Host "    尚未登录 Cloudflare，正在启动浏览器 OAuth 登录..." -ForegroundColor Yellow
        & npx --yes wrangler login
        if ($LASTEXITCODE -ne 0) {
            throw "Cloudflare 登录未完成，已取消部署。"
        }
    } else {
        Write-Host "    Cloudflare 账号已授权。" -ForegroundColor Green
    }

    if (-not $SkipBuild) {
        Write-Step "2/3 执行 TypeScript 类型检查与生产构建"
        & npm run typecheck
        if ($LASTEXITCODE -ne 0) { throw "类型检查失败。" }

        & npm run build
        if ($LASTEXITCODE -ne 0) { throw "生产构建失败。" }
    } else {
        Write-Step "2/3 跳过构建（已指定 -SkipBuild）"
    }

    if (-not (Test-Path (Join-Path $DistDir "index.html"))) {
        throw "未找到 dist/index.html，请先构建项目。"
    }

    Write-Step "3/3 部署至 Cloudflare Pages (项目: $ProjectName)"
    & npx --yes wrangler pages deploy $DistDir --project-name=$ProjectName --branch=$Branch
    if ($LASTEXITCODE -ne 0) {
        throw "Cloudflare Pages 部署失败（退出码: $LASTEXITCODE）。"
    }

    Write-Host "`nCloudflare Pages 部署成功！" -ForegroundColor Green
    exit 0
} catch {
    Write-Host "`n[错误] $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
