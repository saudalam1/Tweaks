window.PulseRig = window.PulseRig || {};

window.PulseRig.CATEGORIES = [
  {
    id: 'power-cpu',
    title: 'Power & CPU Performance',
    description: 'Eliminate power-saving throttling and prioritize active game threads.',
    icon: 'cpu'
  },
  {
    id: 'network-ping',
    title: 'Network & Ping Optimization',
    description: 'Reduce packet buffering, reset stale routes, and prioritize game traffic.',
    icon: 'wifi'
  },
  {
    id: 'system-debloat',
    title: 'System & Background Debloat',
    description: 'Stop background recording, telemetry overhead, and aggressive disk preloading.',
    icon: 'layers'
  },
  {
    id: 'gpu-latency',
    title: 'GPU & Input Latency',
    description: 'Tighten frame scheduling, timer responsiveness, and raw mouse tracking.',
    icon: 'zap'
  }
];

window.PulseRig.PRESETS = [
  {
    id: 'all',
    name: 'Competitive All-In',
    meta: '16/16 tweaks',
    tweakIds: null
  },
  {
    id: 'fps-latency',
    name: 'Max FPS & Latency',
    meta: '8 core tweaks',
    tweakIds: [
      'ultimate-power-plan',
      'disable-usb-pcie-sleep',
      'uncap-core-parking',
      'foreground-thread-priority',
      'enable-hags',
      'enable-game-mode',
      'timer-dynamic-tick',
      'raw-mouse-visual-fx'
    ]
  },
  {
    id: 'network-ping',
    name: 'Low-Ping Network',
    meta: '4 net tweaks',
    tweakIds: [
      'flush-dns-winsock',
      'tcp-autotuning-optimization',
      'disable-network-throttling',
      'mmcss-gaming-priority'
    ]
  },
  {
    id: 'clean-debloat',
    name: 'Light Debloat',
    meta: '4 OS tweaks',
    tweakIds: [
      'disable-game-dvr',
      'disable-sysmain',
      'disable-telemetry-diagtrack',
      'disable-background-apps'
    ]
  }
];

window.PulseRig.TWEAKS = [
  {
    id: 'ultimate-power-plan',
    category: 'power-cpu',
    impact: 'High Impact',
    title: 'Enable Ultimate Performance Power Plan',
    description: 'Unlocks and activates Windows Ultimate Performance mode to prevent micro-stutters from aggressive CPU frequency scaling.',
    badge: 'Safe • Reversible',
    command: 'powershell -NoProfile -Command "$p = powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61; if ($p -match \'([0-9a-fA-F-]{36})\') { powercfg -setactive $matches[1] }"',
    revertCommand: 'powercfg -setactive 381b4222-f694-41f0-9685-ff5bb260df2e'
  },
  {
    id: 'disable-usb-pcie-sleep',
    category: 'power-cpu',
    impact: 'High Impact',
    title: 'Disable USB Selective Suspend & PCIe Power Saving',
    description: 'Keeps gaming mice, keyboards, headsets, and your GPU PCIe bus at full readiness without wake-up latency spikes.',
    badge: 'Safe • Reversible',
    command: 'powercfg /SETACVALUEINDEX SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 0 & powercfg /SETACVALUEINDEX SCHEME_CURRENT 501a4d13-42af-4429-9fd1-a8218c268e20 ee12f906-d277-404b-b6da-e5fa1a576df5 0 & powercfg /SETACTIVE SCHEME_CURRENT',
    revertCommand: 'powercfg /SETACVALUEINDEX SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 1 & powercfg /SETACVALUEINDEX SCHEME_CURRENT 501a4d13-42af-4429-9fd1-a8218c268e20 ee12f906-d277-404b-b6da-e5fa1a576df5 1 & powercfg /SETACTIVE SCHEME_CURRENT'
  },
  {
    id: 'uncap-core-parking',
    category: 'power-cpu',
    impact: 'High Impact',
    title: 'Uncap CPU Core Parking (100% Active Cores)',
    description: 'Prevents Windows from sleeping logical CPU cores while plugged in, improving 1% low FPS consistency in CPU-heavy titles.',
    badge: 'Safe • Reversible',
    command: 'powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR CPMINCORES 100 & powercfg -setactive SCHEME_CURRENT',
    revertCommand: 'powercfg -setacvalueindex SCHEME_CURRENT SUB_PROCESSOR CPMINCORES 10 & powercfg -setactive SCHEME_CURRENT'
  },
  {
    id: 'foreground-thread-priority',
    category: 'power-cpu',
    impact: 'Medium Impact',
    title: 'Prioritize Foreground Game Threads',
    description: 'Sets Win32PrioritySeparation to favor short, high-priority foreground quantum scheduling for smoother frame pacing.',
    badge: 'Safe • Restart Recommended',
    command: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 38 /f',
    revertCommand: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 2 /f'
  },
  {
    id: 'flush-dns-winsock',
    category: 'network-ping',
    impact: 'Medium Impact',
    title: 'Flush DNS Cache & Reset Winsock Catalog',
    description: 'Clears stale DNS records and repairs Windows socket state to reduce initial matchmaking connection hiccups.',
    badge: 'Safe • Restart Recommended',
    command: 'ipconfig /flushdns & netsh winsock reset',
    revertCommand: 'ipconfig /flushdns'
  },
  {
    id: 'tcp-autotuning-optimization',
    category: 'network-ping',
    impact: 'Medium Impact',
    title: 'Optimize TCP Auto-Tuning & Receive Side Scaling',
    description: 'Enables multi-core packet processing (RSS) and disables ECN overhead for steadier ping under heavy network load.',
    badge: 'Safe • Reversible',
    command: 'netsh int tcp set global autotuninglevel=normal & netsh int tcp set global ecncapability=disabled & netsh int tcp set global rss=enabled',
    revertCommand: 'netsh int tcp set global autotuninglevel=normal & netsh int tcp set global ecncapability=default & netsh int tcp set global rss=default'
  },
  {
    id: 'disable-network-throttling',
    category: 'network-ping',
    impact: 'High Impact',
    title: 'Disable Multimedia Network Throttling Index',
    description: 'Removes the default Windows 10-packets-per-millisecond multimedia throttle that can artificially cap background-sensitive game packets.',
    badge: 'Safe • Restart Recommended',
    command: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v NetworkThrottlingIndex /t REG_DWORD /d 4294967295 /f',
    revertCommand: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v NetworkThrottlingIndex /t REG_DWORD /d 10 /f'
  },
  {
    id: 'mmcss-gaming-priority',
    category: 'network-ping',
    impact: 'Medium Impact',
    title: 'Boost MMCSS Gaming Scheduling Priority',
    description: 'Assigns High scheduling category and priority level 6 to the Windows Multimedia Class Scheduler Games profile.',
    badge: 'Safe • Reversible',
    command: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Scheduling Category" /t REG_SZ /d "High" /f & reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Priority" /t REG_DWORD /d 6 /f',
    revertCommand: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Scheduling Category" /t REG_SZ /d "Medium" /f & reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Priority" /t REG_DWORD /d 2 /f'
  },
  {
    id: 'disable-game-dvr',
    category: 'system-debloat',
    impact: 'High Impact',
    title: 'Disable Game DVR & Background Recording',
    description: 'Stops silent Xbox Game Bar background video encoding so GPU encoder and memory bandwidth stay free for your game.',
    badge: 'Safe • Reversible',
    command: 'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f & reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR" /v AllowGameDVR /t REG_DWORD /d 0 /f',
    revertCommand: 'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 1 /f & reg delete "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR" /v AllowGameDVR /f >nul 2>&1'
  },
  {
    id: 'disable-sysmain',
    category: 'system-debloat',
    impact: 'Medium Impact',
    title: 'Disable SysMain (Superfetch) Background Caching',
    description: 'Prevents unnecessary background disk reads and RAM pre-caching on modern NVMe/SATA SSD gaming rigs.',
    badge: 'Safe • Reversible',
    command: 'sc stop "SysMain" >nul 2>&1 & sc config "SysMain" start= disabled',
    revertCommand: 'sc config "SysMain" start= auto & sc start "SysMain" >nul 2>&1'
  },
  {
    id: 'disable-telemetry-diagtrack',
    category: 'system-debloat',
    impact: 'Medium Impact',
    title: 'Disable Windows Diagnostics & Telemetry Service',
    description: 'Stops the DiagTrack telemetry collector from running periodic background uploads and disk scans during matches.',
    badge: 'Safe • Reversible',
    command: 'sc stop "DiagTrack" >nul 2>&1 & sc config "DiagTrack" start= disabled',
    revertCommand: 'sc config "DiagTrack" start= auto & sc start "DiagTrack" >nul 2>&1'
  },
  {
    id: 'disable-background-apps',
    category: 'system-debloat',
    impact: 'Medium Impact',
    title: 'Restrict UWP Background App Execution',
    description: 'Stops unused Microsoft Store background apps from waking CPU cores and consuming memory while gaming.',
    badge: 'Safe • Reversible',
    command: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\BackgroundAccessApplications" /v GlobalUserDisabled /t REG_DWORD /d 1 /f',
    revertCommand: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\BackgroundAccessApplications" /v GlobalUserDisabled /t REG_DWORD /d 0 /f'
  },
  {
    id: 'enable-hags',
    category: 'gpu-latency',
    impact: 'High Impact',
    title: 'Enable Hardware-Accelerated GPU Scheduling',
    description: 'Offloads frame queue management directly to your GPU dedicated scheduling processor to lower render queue latency.',
    badge: 'Safe • Restart Recommended',
    command: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v HwSchMode /t REG_DWORD /d 2 /f',
    revertCommand: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v HwSchMode /t REG_DWORD /d 1 /f'
  },
  {
    id: 'enable-game-mode',
    category: 'gpu-latency',
    impact: 'Medium Impact',
    title: 'Enable Windows Game Mode',
    description: 'Signals Windows Update and background maintenance tasks to pause notifications and defer work while a game is active.',
    badge: 'Safe • Reversible',
    command: 'reg add "HKCU\\Software\\Microsoft\\GameBar" /v AllowAutoGameMode /t REG_DWORD /d 1 /f & reg add "HKCU\\Software\\Microsoft\\GameBar" /v AutoGameModeEnabled /t REG_DWORD /d 1 /f',
    revertCommand: 'reg add "HKCU\\Software\\Microsoft\\GameBar" /v AllowAutoGameMode /t REG_DWORD /d 0 /f & reg add "HKCU\\Software\\Microsoft\\GameBar" /v AutoGameModeEnabled /t REG_DWORD /d 0 /f'
  },
  {
    id: 'timer-dynamic-tick',
    category: 'gpu-latency',
    impact: 'High Impact',
    title: 'Optimize Timer Resolution & Disable Dynamic Tick',
    description: 'Maintains consistent kernel timer interrupts and lowers reserved background CPU time (SystemResponsiveness) to 0%.',
    badge: 'Safe • Restart Recommended',
    command: 'bcdedit /set disabledynamictick yes & reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v SystemResponsiveness /t REG_DWORD /d 0 /f',
    revertCommand: 'bcdedit /deletevalue disabledynamictick >nul 2>&1 & reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v SystemResponsiveness /t REG_DWORD /d 20 /f'
  },
  {
    id: 'raw-mouse-visual-fx',
    category: 'gpu-latency',
    impact: 'High Impact',
    title: 'Disable Mouse Acceleration & Streamline Visual FX',
    description: 'Enforces 1:1 linear pointer tracking ("Enhance pointer precision" off) and configures Windows visual effects for performance.',
    badge: 'Safe • Reversible',
    command: 'reg add "HKCU\\Control Panel\\Mouse" /v MouseSpeed /t REG_SZ /d "0" /f & reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold1 /t REG_SZ /d "0" /f & reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold2 /t REG_SZ /d "0" /f & reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects" /v VisualFXSetting /t REG_DWORD /d 2 /f',
    revertCommand: 'reg add "HKCU\\Control Panel\\Mouse" /v MouseSpeed /t REG_SZ /d "1" /f & reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold1 /t REG_SZ /d "6" /f & reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold2 /t REG_SZ /d "10" /f & reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects" /v VisualFXSetting /t REG_DWORD /d 0 /f'
  }
];

window.PulseRig.FAQS = [
  {
    id: 'faq-safety',
    question: 'Are these tweaks safe, and should I create a System Restore Point first?',
    answer: 'Yes. Every tweak uses standard built-in Windows utilities (powercfg, reg, netsh, sc, and bcdedit) with zero third-party binaries or permanent system file deletion. Before running any optimization batch file, we still recommend creating a Windows System Restore Point via "Create a restore point" in the Start Menu so you always have a one-click snapshot.'
  },
  {
    id: 'faq-bios',
    question: 'Why do BIOS settings like XMP / EXPO or Resizable BAR require manual reboot entry instead of a script?',
    answer: 'Memory profiles (Intel XMP / AMD EXPO), Resizable BAR, and CPU voltage/fan curves initialize in UEFI firmware before Windows boots. For security and hardware stability, Windows user-mode or Administrator scripts cannot directly rewrite low-level motherboard memory timings or PCIe BAR allocations—those must be toggled inside your BIOS/UEFI setup screen on reboot.'
  },
  {
    id: 'faq-revert',
    question: 'How do I revert applied tweaks back to default Windows behavior?',
    answer: 'Open the Tweaks & Commands page and click "Download Restore Defaults Script" in the top action bar. Running that auto-elevating .bat file resets power plans back to Balanced, re-enables standard Windows defaults for Game DVR, SysMain, DiagTrack, mouse precision, TCP settings, and deletes the dynamic tick override. Restart your PC afterward for all defaults to take full effect.'
  }
];
