param(
 [Parameter(Mandatory=$true)]
 [ValidateSet('Read','Write')]
 [string]$Mode
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Security
$storeFolder = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'BuzzLift'
$storePath = Join-Path $storeFolder 'gemini-key.dpapi'

if ($Mode -eq 'Read') {
 if (-not (Test-Path -LiteralPath $storePath -PathType Leaf)) { exit 2 }
 try {
  $protected = [Convert]::FromBase64String([IO.File]::ReadAllText($storePath))
  $clear = [Security.Cryptography.ProtectedData]::Unprotect(
   $protected,
   $null,
   [Security.Cryptography.DataProtectionScope]::LocalMachine
  )
  try { [Console]::Out.Write([Text.Encoding]::UTF8.GetString($clear)) }
  finally { [Array]::Clear($clear, 0, $clear.Length) }
 }
 finally {
  if ($protected) { [Array]::Clear($protected, 0, $protected.Length) }
 }
 exit 0
}

$key = [Console]::In.ReadToEnd()
if ([string]::IsNullOrWhiteSpace($key)) { exit 3 }
$clearBytes = [Text.Encoding]::UTF8.GetBytes($key)
$protectedBytes = $null
$temporaryPath = $storePath + '.' + $PID + '.tmp'
try {
 $protectedBytes = [Security.Cryptography.ProtectedData]::Protect(
  $clearBytes,
  $null,
  [Security.Cryptography.DataProtectionScope]::LocalMachine
 )
 [IO.Directory]::CreateDirectory($storeFolder) | Out-Null
 [IO.File]::WriteAllText($temporaryPath, [Convert]::ToBase64String($protectedBytes), [Text.Encoding]::ASCII)
 Move-Item -LiteralPath $temporaryPath -Destination $storePath -Force
}
finally {
 [Array]::Clear($clearBytes, 0, $clearBytes.Length)
 if ($protectedBytes) { [Array]::Clear($protectedBytes, 0, $protectedBytes.Length) }
 Remove-Item -LiteralPath $temporaryPath -Force -ErrorAction SilentlyContinue
}
