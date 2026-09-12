$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.IO.Compression.FileSystem

$extensions = Get-ChildItem -Path $PSScriptRoot -Directory |
  Where-Object { Test-Path (Join-Path $_.FullName "manifest.json") }

foreach ($extension in $extensions) {
  $output = Join-Path $PSScriptRoot "$($extension.Name).xpi"

  if (Test-Path $output) {
    Remove-Item $output -Force
  }

  [IO.Compression.ZipFile]::CreateFromDirectory(
    $extension.FullName,
    $output,
    [IO.Compression.CompressionLevel]::Optimal,
    $false
  )

  Write-Host "Creado: $($extension.Name).xpi"
}
