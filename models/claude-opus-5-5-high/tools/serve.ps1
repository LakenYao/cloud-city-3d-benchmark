# Serves the prebuilt ./dist folder on this computer only. Needs nothing beyond Windows itself.
# Saved with a byte order mark: without it, Windows PowerShell 5.1 would garble the Chinese text.
param([int]$Port = 4180, [switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\dist'))
if (-not (Test-Path -LiteralPath (Join-Path $root 'index.html'))) {
  $root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\..\..\docs\claude'))
}
if (-not (Test-Path -LiteralPath (Join-Path $root 'index.html'))) {
  Write-Host 'The dist folder is missing. Install Node.js 20 or newer, then run:  npm install  and  npm run build' -ForegroundColor Yellow
  Write-Host '找不到 dist 文件夹。请安装 Node.js 20.19 或更高版本，然后依次运行：npm install 和 npm run build' -ForegroundColor Yellow
  exit 1
}
$types = @{ '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.json' = 'application/json'; '.map' = 'application/json'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.ico' = 'image/x-icon' }

# Take the first free port, so a second copy never fails to start.
$listener = $null
foreach ($p in $Port..($Port + 20)) {
  $l = New-Object Net.HttpListener
  $l.Prefixes.Add("http://localhost:$p/")
  try { $l.Start(); $listener = $l; $Port = $p; break } catch { $l.Close() }
}
if (-not $listener) { Write-Host "No free port between $Port and $($Port + 20).  端口 $Port 到 $($Port + 20) 均被占用。" -ForegroundColor Red; exit 1 }

$url = "http://localhost:$Port/"
Write-Host ''
Write-Host '  云上之城 · THE CITY ABOVE THE CLOUDS' -ForegroundColor Cyan
Write-Host "  $url"
Write-Host '  参观期间请保持此窗口打开。关闭窗口或按 Ctrl+C 即可停止。'
Write-Host '  Keep this window open while you visit. Close it, or press Ctrl+C, to stop.'
Write-Host ''
if (-not $NoBrowser) { Start-Process $url }

try {
  while ($listener.IsListening) {
    # Waiting in short slices keeps Ctrl+C responsive.
    $wait = $listener.BeginGetContext($null, $null)
    while (-not $wait.AsyncWaitHandle.WaitOne(250)) { }
    $ctx = $listener.EndGetContext($wait)
    $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
      if (-not $rel) { $rel = 'index.html' }
      $file = [IO.Path]::GetFullPath((Join-Path $root $rel))
      $inside = $file.StartsWith($root + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)
      if ($inside -and [IO.File]::Exists($file)) {
        $bytes = [IO.File]::ReadAllBytes($file)
        $type = $types[[IO.Path]::GetExtension($file).ToLowerInvariant()]
        if (-not $type) { $type = 'application/octet-stream' }
        $res.ContentType = $type
        $res.Headers['Cache-Control'] = 'no-cache'
        $res.ContentLength64 = $bytes.Length
        if ($ctx.Request.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
      } else { $res.StatusCode = 404 }
    } catch { try { $res.StatusCode = 500 } catch { } } finally { try { $res.Close() } catch { } }
  }
} finally { $listener.Stop(); $listener.Close() }
