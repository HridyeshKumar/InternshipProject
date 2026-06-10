$index = Join-Path $PSScriptRoot 'index.html'
$archive = Join-Path $PSScriptRoot 'archive.html'

function Fix-Text([string]$path, [hashtable]$replacements) {
  $text = Get-Content $path -Raw
  foreach ($pair in $replacements.GetEnumerator()) {
    $text = $text.Replace($pair.Key, $pair.Value)
  }
  Set-Content -Path $path -Value $text -Encoding utf8
}

Fix-Text $index @{
  ([char]0x00C2 + [char]0x00A9) = [char]0x00A9
  ([char]0x00E2 + [char]0x0086 + [char]0x0093) = [char]0x2193
  ([char]0x00E2 + [char]0x0086 + [char]0x0092) = [char]0x2192
  ([char]0x00E2 + [char]0x0096 + [char]0x00A4) = [char]0x25A4
  ([char]0x00E2 + [char]0x0178 + [char]0x00A1) = [char]0x25CC
  ([char]0x00E2 + [char]0x009C + [char]0x0088) = [char]0x2708
}

Fix-Text $archive @{
  ([char]0x00C2 + [char]0x00A9) = [char]0x00A9
  ([char]0x00E2 + [char]0x2014 + [char]0x00AB) = [char]0x25EB
  ([char]0x00E2 + [char]0x02C6 + [char]0x00B0) = [char]0x2630
  ([char]0x00E2 + [char]0x20AC + [char]0x2039) = [char]0x2039
  ([char]0x00E2 + [char]0x20AC + [char]0x00BA) = [char]0x203A
}
