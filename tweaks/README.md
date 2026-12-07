# PulseRig — PC Gaming Performance Optimizer

A modern, dark-themed, zero-build PC gaming optimization web application with a sleek cyber/esports hardware-utility interface. Built with modular vanilla HTML5, CSS3, and JavaScript so it runs cleanly both over HTTP and directly via `file://`.

## Features

### 1. Home Workbench
- **Interactive Quick Tuning Profiles:** Switch between `Competitive All-In`, `Max FPS & Latency`, `Low-Ping Network`, and `Light Debloat` with live telemetry bars and terminal snippet previews.
- **1-Click Boost Script Download:** Compiles active optimizations into an auto-elevating Windows `.bat` script (`pulserig-gaming-boost.bat`) with a built-in UAC `net session` elevation header and clear terminal progress logs.
- **Live Script Preview & 3-Step Guide Modal:** Inspect the full compiled `.bat` script in-browser before downloading, and follow the step-by-step execution guide after download.

### 2. Tweaks & Commands Inspector
- **16 Reversible Windows 10/11 Tweaks** across 4 categories:
  - **Power & CPU Performance**
  - **Network & Ping Optimization**
  - **System & Background Debloat**
  - **GPU & Input Latency**
- **Per-Card Interactive Controls:** Toggle individual tweaks on/off, switch between **Apply CMD** and **Revert CMD** tabs on any card, and copy commands with one click.
- **Search, Filter & Custom Scripts:** Filter by category or keyword, preview the compiled batch file, download a **Custom Boost Script**, or download a **Restore Defaults Script** (`pulserig-restore-defaults.bat`) to revert settings to standard Windows defaults.

### 3. Contact, Support & FAQ
- **Validated Support Form:** Collects Gamer Tag / Name, Email, Topic (`Suggest a Tweak`, `Report an Issue`, `General Question`), and Message with live character counting.
- **Direct Contact Routing:** Routes submissions to WhatsApp (`+92 311 2011747`) and email (`saudalam3579@gmail.com`), alongside a floating bottom-right WhatsApp quick-chat button and one-click email copy.
- **Collapsible FAQ Accordion:** Covers Windows System Restore Points, why BIOS settings (XMP/EXPO, Resizable BAR) require manual reboot entry, and how to revert applied tweaks.

## Project Structure

```text
d:\tweaks\
├── index.html
├── README.md
├── css/
│   ├── tokens.css
│   ├── base.css
│   └── components.css
└── js/
    ├── App.js
    ├── data/
    │   └── tweaksData.js
    ├── utils/
    │   ├── batGenerator.js
    │   └── clipboard.js
    ├── components/
    │   ├── Navbar.js
    │   └── GuideModal.js
    └── pages/
        ├── HomePage.js
        ├── TweaksPage.js
        └── ContactPage.js
```

## Usage

1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox) or serve the folder with any static HTTP server.
2. Select a tuning profile on **Home** or customize individual commands on **Tweaks & Commands**.
3. Click **Boost My PC (1-Click Script)** or **Download Custom Boost Script**.
4. Open the downloaded `.bat` file, accept the Windows Administrator UAC prompt, wait for the commands to complete, and restart your PC.
5. Before making system changes, creating a Windows System Restore Point is recommended.

## Contact

- **Email:** saudalam3579@gmail.com
- **WhatsApp:** +92 311 2011747

## Copyright

Copyright © 2026 **Saud Alam**. All rights reserved.
