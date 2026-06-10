$url = 'https://github.com/cli/cli/releases/latest/download/gh_2.93.0_windows_amd64.msi'
$out = "$env:TEMP\gh.msi"
Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing
Start-Process msiexec -ArgumentList '/i', $out, '/quiet', '/norestart' -Wait
if (Get-Command gh -ErrorAction SilentlyContinue) { gh --version } else { Write-Output 'GH_NOT_FOUND' }