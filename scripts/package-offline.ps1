[CmdletBinding()]
param([switch]$ArchiveOnly)

$ErrorActionPreference = 'Stop'
$repoRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$outputRoot = [System.IO.Path]::GetFullPath((Join-Path $repoRoot 'output'))
$bundleRoot = [System.IO.Path]::GetFullPath((Join-Path $outputRoot 'product-experience-offline'))
$archivePath = [System.IO.Path]::GetFullPath((Join-Path $outputRoot 'product-experience-offline.zip'))
$outputPrefix = $outputRoot.TrimEnd([char[]]@('\', '/')) + [System.IO.Path]::DirectorySeparatorChar
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$tempRoot = [System.IO.Path]::GetFullPath((Join-Path ([System.IO.Path]::GetTempPath()) "optispray-offline-$stamp"))
$tempPrefix = $tempRoot.TrimEnd([char[]]@('\', '/')) + [System.IO.Path]::DirectorySeparatorChar
$buildRoot = [System.IO.Path]::GetFullPath((Join-Path $tempRoot 'build'))
$bundleStage = [System.IO.Path]::GetFullPath((Join-Path $tempRoot 'package'))
$archiveStage = [System.IO.Path]::GetFullPath((Join-Path $tempRoot 'archive.zip'))
$bundleIncoming = [System.IO.Path]::GetFullPath((Join-Path $outputRoot ".product-experience-package-$stamp"))
$archiveIncoming = [System.IO.Path]::GetFullPath((Join-Path $outputRoot ".product-experience-archive-$stamp.zip"))
$backupRoot = [System.IO.Path]::GetFullPath((Join-Path $outputRoot "previous-product-experience-offline-$stamp"))
$backupPrefix = 'previous-product-experience-offline-'

foreach ($path in @($bundleRoot, $archivePath, $bundleIncoming, $archiveIncoming, $backupRoot)) {
  if (-not $path.StartsWith($outputPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "Offline package paths must remain inside the repository output folder: $path"
  }
  if ($path -in @($bundleIncoming, $archiveIncoming, $backupRoot) -and (Test-Path -LiteralPath $path)) {
    throw "The unique offline packaging path already exists: $path"
  }
}
$tempParentPrefix = [System.IO.Path]::GetFullPath([System.IO.Path]::GetTempPath()).TrimEnd([char[]]@('\', '/')) + [System.IO.Path]::DirectorySeparatorChar
if (-not $tempRoot.StartsWith($tempParentPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
  throw "The staging folder must remain inside the system temporary folder: $tempRoot"
}
foreach ($path in @($buildRoot, $bundleStage, $archiveStage)) {
  if (-not $path.StartsWith($tempPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "Staging paths must remain inside the temporary folder: $path"
  }
}
if (Test-Path -LiteralPath $tempRoot) {
  throw "The temporary staging folder already exists: $tempRoot"
}

function Remove-StagingPath {
  param([string]$Path, [string]$Prefix)
  if (-not (Test-Path -LiteralPath $Path)) { return }
  $fullPath = [System.IO.Path]::GetFullPath($Path)
  $withinPrefix = ($fullPath + [System.IO.Path]::DirectorySeparatorChar).StartsWith($Prefix, [System.StringComparison]::OrdinalIgnoreCase)
  if ($withinPrefix) {
    Remove-Item -LiteralPath $fullPath -Recurse -Force
  }
}

New-Item -ItemType Directory -Path $outputRoot -Force | Out-Null
New-Item -ItemType Directory -Path $tempRoot | Out-Null
try {
  Push-Location $repoRoot
  try {
    & npm run build -- --outDir $buildRoot
    if ($LASTEXITCODE -ne 0) { throw "Production build failed with exit code $LASTEXITCODE." }
  } finally {
    Pop-Location
  }

  $launcherPath = Join-Path $PSScriptRoot 'Start-Offline-Review.ps1'
  $openLauncherPath = Join-Path $PSScriptRoot 'Open-Product-Experience.ps1'
  $openShortcutPath = Join-Path $repoRoot 'Open-Product-Experience.cmd'
  $readmePath = Join-Path $PSScriptRoot 'OFFLINE-REVIEW-README.txt'
  foreach ($requiredPath in @($buildRoot, $launcherPath, $openLauncherPath, $openShortcutPath, $readmePath)) {
    if (-not (Test-Path -LiteralPath $requiredPath)) { throw "Required offline package input is missing: $requiredPath" }
  }

  $siteRoot = Join-Path $bundleStage 'site'
  New-Item -ItemType Directory -Path $siteRoot -Force | Out-Null
  Copy-Item -Path (Join-Path $buildRoot '*') -Destination $siteRoot -Recurse -Force
  Copy-Item -LiteralPath $launcherPath -Destination $bundleStage
  Copy-Item -LiteralPath $openLauncherPath -Destination $bundleStage
  Copy-Item -LiteralPath $openShortcutPath -Destination $bundleStage
  Copy-Item -LiteralPath $readmePath -Destination $bundleStage

  Add-Type -AssemblyName System.IO.Compression
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $archive = [System.IO.Compression.ZipFile]::Open($archiveStage, [System.IO.Compression.ZipArchiveMode]::Create)
  try {
    $bundlePrefix = $bundleStage.TrimEnd([char[]]@('\', '/')) + [System.IO.Path]::DirectorySeparatorChar
    foreach ($file in Get-ChildItem -LiteralPath $bundleStage -File -Recurse) {
      $entryName = $file.FullName.Substring($bundlePrefix.Length).Replace('\', '/')
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $archive,
        $file.FullName,
        $entryName,
        [System.IO.Compression.CompressionLevel]::Optimal
      ) | Out-Null
    }
  } finally {
    $archive.Dispose()
  }

  # The staging folder lives on the system temp volume, so the ZIP crosses into output/ before the swap.
  Copy-Item -LiteralPath $archiveStage -Destination $archiveIncoming
  if ($ArchiveOnly) {
    if (Test-Path -LiteralPath $archivePath) {
      New-Item -ItemType Directory -Path $backupRoot | Out-Null
      $backupArchive = Join-Path $backupRoot 'product-experience-offline.zip'
      [System.IO.File]::Replace($archiveIncoming, $archivePath, $backupArchive)
    } else {
      Move-Item -LiteralPath $archiveIncoming -Destination $archivePath
    }
  } else {
    if ((Test-Path -LiteralPath $bundleRoot) -or (Test-Path -LiteralPath $archivePath)) {
      New-Item -ItemType Directory -Path $backupRoot | Out-Null
      if (Test-Path -LiteralPath $bundleRoot) {
        Move-Item -LiteralPath $bundleRoot -Destination (Join-Path $backupRoot 'product-experience-offline')
      }
      if (Test-Path -LiteralPath $archivePath) {
        Move-Item -LiteralPath $archivePath -Destination (Join-Path $backupRoot 'product-experience-offline.zip')
      }
      Write-Host 'Previous offline files were preserved at:' -ForegroundColor Yellow
      Write-Host $backupRoot
    }
    Copy-Item -LiteralPath $bundleStage -Destination $bundleIncoming -Recurse
    Move-Item -LiteralPath $bundleIncoming -Destination $bundleRoot
    Move-Item -LiteralPath $archiveIncoming -Destination $archivePath
  }

  # Keep only the most recent previous-package backup so output/ does not grow with every build.
  $backups = @(Get-ChildItem -LiteralPath $outputRoot -Directory |
    Where-Object { $_.Name.StartsWith($backupPrefix, [System.StringComparison]::OrdinalIgnoreCase) } |
    Sort-Object Name -Descending)
  foreach ($staleBackup in @($backups | Select-Object -Skip 1)) {
    Remove-StagingPath -Path $staleBackup.FullName -Prefix $outputPrefix
  }

  Write-Host 'Offline review package created:' -ForegroundColor Green
  Write-Host $archivePath
  Write-Host 'Extract the ZIP and double-click Open-Product-Experience.cmd to open the local preview.'
} finally {
  Remove-StagingPath -Path $tempRoot -Prefix $tempPrefix
  Remove-StagingPath -Path $bundleIncoming -Prefix $outputPrefix
  Remove-StagingPath -Path $archiveIncoming -Prefix $outputPrefix
}
