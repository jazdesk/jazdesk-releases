<div align="center">

# JazDesk

**All your work. One place.**

Your apps, accounts, passwords, files and tools in one private, encrypted desktop workspace for Windows.

[**Download for Windows**](https://github.com/ssanaullahrais/jazdesk-releases/releases/latest) · [All releases](https://github.com/ssanaullahrais/jazdesk-releases/releases) · [Changelog](CHANGELOG.md)

[![Latest release](https://img.shields.io/github/v/release/ssanaullahrais/jazdesk-releases?label=latest&color=7c3aed)](https://github.com/ssanaullahrais/jazdesk-releases/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/ssanaullahrais/jazdesk-releases/total?color=7c3aed)](https://github.com/ssanaullahrais/jazdesk-releases/releases)
![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4)

</div>

---

## Install

1. Open the [latest release](https://github.com/ssanaullahrais/jazdesk-releases/releases/latest).
2. Download `JazDesk_<version>_x64-setup.exe` (or the `.msi`) and run it. No administrator rights are needed.
3. Open JazDesk from the Start menu and create your login.

> **Windows SmartScreen** may say the publisher is unknown, because the installer is not yet signed with a paid code-signing certificate. Choose **More info > Run anyway**. Every update is signed with JazDesk's own key and checked before it installs.

**Requirements:** Windows 10 or 11 (64-bit).

## What you get

- **Every app in one window.** Gmail, Slack, Notion, ChatGPT, Claude and hundreds more open as their own apps, signed in, with as many accounts as you need, each in its own private space.
- **Groups and workspaces.** Put the apps you use together in a group; keep work, clients and personal life in separate workspaces. A workspace you are not in goes to sleep and uses nothing.
- **A real browser built in.** Tabs, split view, bookmarks, history, downloads, ad and tracker blocking, per-site permissions.
- **An encrypted vault.** Passwords, notes, API keys and `.env` files, protected by your login and Windows Hello (PIN, fingerprint or face).
- **Files and tools.** SFTP / FTP manager, SSH launcher, uptime and domain monitoring, and 24 developer tools.
- **Private by design.** Everything is stored on your computer, encrypted. There is no account to create and no server that holds your data.

## Updates

JazDesk updates itself. It checks for a new version when it starts and every few hours, then downloads and installs it with a small notice at the bottom right. You can turn this off, or check by hand, in **Settings > App updates**.

This repository is the update feed: the latest version is described in `latest.json`, which every release includes.

## About this repository

It only holds releases: the installers, their signatures (`.sig`) and `latest.json`. The source code is private.

| File in a release | What it is |
|---|---|
| `JazDesk_<version>_x64-setup.exe` | The installer (recommended) |
| `JazDesk_<version>_x64_en-US.msi` | The same, as a Windows Installer package |
| `*.sig` | The signature JazDesk checks before it installs an update |
| `latest.json` | The update feed |

## Help and policies

[Support](SUPPORT.md) · [Security](SECURITY.md) · [Privacy](PRIVACY.md) · [License](LICENSE)
