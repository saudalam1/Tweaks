window.PulseRig = window.PulseRig || {};

window.PulseRig.HomePage = {
  escapeHtml: function (str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  computeTelemetry: function (tweaks, enabledMap) {
    var categories = {
      'power-cpu': { enabled: 0, total: 0 },
      'network-ping': { enabled: 0, total: 0 },
      'system-debloat': { enabled: 0, total: 0 },
      'gpu-latency': { enabled: 0, total: 0 }
    };

    tweaks.forEach(function (t) {
      if (categories[t.category]) {
        categories[t.category].total += 1;
        if (enabledMap[t.id]) {
          categories[t.category].enabled += 1;
        }
      }
    });

    function pct(cat) {
      return cat.total ? Math.round((cat.enabled / cat.total) * 100) : 0;
    }

    var latencyPct = Math.round((pct(categories['gpu-latency']) + pct(categories['power-cpu'])) / 2);
    var fpsPct = Math.round((pct(categories['power-cpu']) + pct(categories['system-debloat'])) / 2);
    var netPct = pct(categories['network-ping']);

    return {
      latency: latencyPct,
      fps: fpsPct,
      network: netPct
    };
  },

  render: function (tweaks, presets, enabledMap, activePresetId) {
    var self = this;
    var activeTweaks = tweaks.filter(function (t) { return !!enabledMap[t.id]; });
    var enabledCount = activeTweaks.length;
    var totalCount = tweaks.length;
    var telemetry = this.computeTelemetry(tweaks, enabledMap);

    var presetButtons = presets.map(function (preset) {
      var activeClass = activePresetId === preset.id ? ' is-active' : '';
      return [
        '<button type="button" class="preset-pill' + activeClass + '" data-action="apply-preset" data-preset="' + preset.id + '">',
        '  <span class="preset-pill-name">' + self.escapeHtml(preset.name) + '</span>',
        '  <span class="preset-pill-meta">' + self.escapeHtml(preset.meta) + '</span>',
        '</button>'
      ].join('\n');
    }).join('\n');

    var previewCommandLines = activeTweaks.slice(0, 3).map(function (t, idx) {
      return '<div class="mini-terminal-line"><span class="mini-terminal-prompt">[' + (idx + 1) + '/' + enabledCount + ']</span> ' + self.escapeHtml(t.title) + '</div>';
    }).join('\n');

    if (enabledCount === 0) {
      previewCommandLines = '<div class="mini-terminal-line mini-terminal-muted">No tweaks active. Choose a preset or enable tweaks to compile.</div>';
    } else if (enabledCount > 3) {
      previewCommandLines += '\n<div class="mini-terminal-line mini-terminal-muted">... + ' + (enabledCount - 3) + ' more commands compiled cleanly</div>';
    }

    return [
      '<section class="hero-section page-enter">',
      '  <div class="container">',
      '    <div class="hero-split">',
      '      <div class="hero-copy">',
      '        <div class="hero-kicker">',
      '          <span class="hero-kicker-dot" aria-hidden="true"></span>',
      '          <span>Windows 10 &amp; 11 • Zero-Binary Optimizer</span>',
      '        </div>',
      '        <h1 class="hero-title">Unlock Your PC\'s Maximum <span class="hero-title-accent">Gaming Performance</span></h1>',
      '        <p class="hero-subtitle">Transparent, reversible Windows power, network, service, and GPU scheduling optimizations built for competitive frame pacing and lower input latency—compiled directly into an auditable batch script.</p>',
      '        <div class="hero-actions">',
      '          <button type="button" class="btn btn-primary btn-lg" id="hero-boost-btn">',
      '            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      '            <span>Boost My PC (1-Click Script)</span>',
      '          </button>',
      '          <button type="button" class="btn btn-secondary btn-lg" id="hero-inspect-btn">',
      '            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
      '            <span>Inspect All Commands</span>',
      '          </button>',
      '        </div>',
      '        <div class="hero-trust-strip">',
      '          <span class="trust-item">',
      '            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      '            <span>Auto-UAC Elevation</span>',
      '          </span>',
      '          <span class="trust-item">',
      '            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      '            <span>1-Click Restore Script</span>',
      '          </span>',
      '          <span class="trust-item">',
      '            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      '            <span>100% Open CMD &amp; PowerShell</span>',
      '          </span>',
      '        </div>',
      '      </div>',
      '      <aside class="workbench-panel" aria-label="Interactive Optimization Workbench">',
      '        <div class="workbench-topbar">',
      '          <div class="workbench-title-group">',
      '            <span class="workbench-lights" aria-hidden="true"><span></span><span></span><span></span></span>',
      '            <span>pulserig-gaming-boost.bat</span>',
      '          </div>',
      '          <button type="button" class="btn btn-ghost" id="home-preview-btn" style="padding: 4px 10px; font-size: 0.75rem;">Preview Script</button>',
      '        </div>',
      '        <div class="workbench-body">',
      '          <div>',
      '            <div class="preset-label-row">',
      '              <span>Quick Tuning Profile</span>',
      '              <span>' + enabledCount + ' / ' + totalCount + ' Active</span>',
      '            </div>',
      '            <div class="preset-grid">',
                     presetButtons,
      '            </div>',
      '          </div>',
      '          <div class="telemetry-bars">',
      '            <div class="telemetry-row">',
      '              <div class="telemetry-head"><span>Input &amp; GPU Scheduling</span><strong>' + telemetry.latency + '%</strong></div>',
      '              <div class="telemetry-track"><div class="telemetry-fill" style="width: ' + telemetry.latency + '%"></div></div>',
      '            </div>',
      '            <div class="telemetry-row">',
      '              <div class="telemetry-head"><span>CPU &amp; Frame Pacing</span><strong>' + telemetry.fps + '%</strong></div>',
      '              <div class="telemetry-track"><div class="telemetry-fill" style="width: ' + telemetry.fps + '%"></div></div>',
      '            </div>',
      '            <div class="telemetry-row">',
      '              <div class="telemetry-head"><span>Network &amp; Ping Tuning</span><strong>' + telemetry.network + '%</strong></div>',
      '              <div class="telemetry-track"><div class="telemetry-fill" style="width: ' + telemetry.network + '%"></div></div>',
      '            </div>',
      '          </div>',
      '          <div class="mini-terminal">',
      '            <div class="mini-terminal-line"><span class="mini-terminal-prompt">@echo off</span> &amp; net session &gt;nul 2&gt;&amp;1 (UAC Elevate)</div>',
                   previewCommandLines,
      '          </div>',
      '        </div>',
      '      </aside>',
      '    </div>',
      '  </div>',
      '</section>',
      '<section class="features-section">',
      '  <div class="container">',
      '    <div class="section-header">',
      '      <div>',
      '        <h2 class="section-title">Engineered for Competitive Consistency</h2>',
      '        <p class="section-subtitle">Focused OS-level tuning that strips away background noise without breaking Windows stability.</p>',
      '      </div>',
      '    </div>',
      '    <div class="features-grid">',
      '      <article class="feature-card">',
      '        <div class="feature-card-top">',
      '          <div class="feature-icon">',
      '            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      '          </div>',
      '          <span class="feature-metric-tag">USB + HAGS</span>',
      '        </div>',
      '        <h3 class="feature-title">Lower Input Latency</h3>',
      '        <p class="feature-desc">Disables USB selective suspend, locks pointer tracking to raw 1:1 input, enables Hardware-Accelerated GPU Scheduling, and stabilizes kernel timer resolution.</p>',
      '      </article>',
      '      <article class="feature-card">',
      '        <div class="feature-card-top">',
      '          <div class="feature-icon feature-icon-emerald">',
      '            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      '          </div>',
      '          <span class="feature-metric-tag">1% LOWS</span>',
      '        </div>',
      '        <h3 class="feature-title">Higher &amp; Stable FPS</h3>',
      '        <p class="feature-desc">Activates Ultimate Performance power delivery, uncaps CPU core parking, stops silent Game DVR capture overhead, and prioritizes foreground game threads.</p>',
      '      </article>',
      '      <article class="feature-card">',
      '        <div class="feature-card-top">',
      '          <div class="feature-icon">',
      '            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      '          </div>',
      '          <span class="feature-metric-tag">OPEN .BAT</span>',
      '        </div>',
      '        <h3 class="feature-title">100% Transparent Open Commands</h3>',
      '        <p class="feature-desc">Every single line inside your generated .bat script is readable in plain text before download, paired with an instant Restore Defaults script.</p>',
      '      </article>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }
};
