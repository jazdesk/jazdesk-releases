# Security

## Reporting a vulnerability

Please do not open a public issue for a security problem. Write to studio@jazmove.com, or use **Security > Report a vulnerability** on this repository's page
(GitHub private reporting). Include the JazDesk version (Settings > Updates and help), what you did, and what happened. You will get
an answer as soon as it has been looked at, and a fix is released as an update.

## Supported versions

Only the latest release receives fixes. JazDesk installs new versions when it is opened, unless automatic updates are off.

## Checking a download

Every release lists a `SHA256SUMS.txt`. To check a file in PowerShell:

```powershell
Get-FileHash .\JazDesk-Setup.exe -Algorithm SHA256
```

The result must match the line for that file. Updates installed by JazDesk itself are also checked against JazDesk's signing key
before they run.
