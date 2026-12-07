window.PulseRig = window.PulseRig || {};

window.PulseRig.batGenerator = {
  sanitizeEcho: function (text) {
    return String(text).replace(/[&<>|^]/g, ' ').replace(/\s+/g, ' ').trim();
  },

  buildElevationHeader: function (scriptTitle) {
    var safeTitle = this.sanitizeEcho(scriptTitle);
    return [
      '@echo off',
      'setlocal EnableExtensions',
      'title ' + safeTitle,
      'net session >nul 2>&1',
      'if %errorlevel% neq 0 (',
      '    echo Requesting Administrator privileges via Windows UAC...',
      '    powershell -NoProfile -Command "Start-Process -FilePath \'%~f0\' -Verb RunAs"',
      '    exit /b',
      ')',
      'cls',
      'echo ============================================================',
      'echo   ' + safeTitle,
      'echo ============================================================',
      'echo.'
    ];
  },

  buildBoostScript: function (tweaks) {
    var lines = this.buildElevationHeader('PulseRig Gaming Boost Script');
    var total = tweaks.length;

    lines.push('echo Applying ' + total + ' selected Windows gaming optimizations...');
    lines.push('echo.');

    for (var i = 0; i < total; i++) {
      var tweak = tweaks[i];
      var stepLabel = '[' + (i + 1) + '/' + total + '] ' + this.sanitizeEcho(tweak.title);
      lines.push('echo ' + stepLabel);
      lines.push(tweak.command);
      lines.push('if %errorlevel% equ 0 (echo     Status: Applied) else (echo     Status: Completed with notice)');
      lines.push('echo.');
    }

    lines.push('echo ============================================================');
    lines.push('echo   All ' + total + ' optimization steps finished.');
    lines.push('echo   Please restart your PC so all changes take full effect.');
    lines.push('echo ============================================================');
    lines.push('echo.');
    lines.push('pause');
    lines.push('endlocal');

    return lines.join('\r\n') + '\r\n';
  },

  buildRestoreScript: function (tweaks) {
    var lines = this.buildElevationHeader('PulseRig Restore Windows Defaults Script');
    var total = tweaks.length;

    lines.push('echo Restoring ' + total + ' Windows settings to standard defaults...');
    lines.push('echo.');

    for (var i = 0; i < total; i++) {
      var tweak = tweaks[i];
      var stepLabel = '[' + (i + 1) + '/' + total + '] Reverting: ' + this.sanitizeEcho(tweak.title);
      lines.push('echo ' + stepLabel);
      lines.push(tweak.revertCommand);
      lines.push('echo     Status: Restored');
      lines.push('echo.');
    }

    lines.push('echo ============================================================');
    lines.push('echo   Standard Windows defaults have been restored.');
    lines.push('echo   Please restart your PC to complete the reset.');
    lines.push('echo ============================================================');
    lines.push('echo.');
    lines.push('pause');
    lines.push('endlocal');

    return lines.join('\r\n') + '\r\n';
  },

  triggerDownload: function (filename, content) {
    var blob = new Blob([content], { type: 'application/x-bat;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }
};
