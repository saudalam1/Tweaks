window.PulseRig = window.PulseRig || {};

window.PulseRig.GuideModal = {
  escapeHtml: function (str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  render: function (modalState) {
    if (!modalState || !modalState.isOpen) {
      return '';
    }

    if (modalState.mode === 'preview') {
      return [
        '<div class="modal-backdrop" id="guide-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="guide-modal-title">',
        '  <div class="modal-card modal-card-wide">',
        '    <div class="modal-header">',
        '      <div>',
        '        <h2 class="modal-title" id="guide-modal-title">Live Compiled Script Preview</h2>',
        '      </div>',
        '      <button type="button" class="modal-close" id="guide-modal-close" aria-label="Close preview">',
        '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
        '      </button>',
        '    </div>',
        '    <div class="modal-filename">',
        '      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
        '      <span>' + this.escapeHtml(modalState.filename) + ' (' + modalState.commandCount + ' tweaks included)</span>',
        '    </div>',
        '    <pre class="script-preview-code"><code>' + this.escapeHtml(modalState.scriptContent || '') + '</code></pre>',
        '    <div class="modal-footer">',
        '      <button type="button" class="btn btn-secondary" id="preview-copy-btn">Copy Full Script</button>',
        '      <button type="button" class="btn btn-primary" id="preview-download-btn">Download .bat File</button>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('\n');
    }

    var isRestore = modalState.mode === 'restore';
    var heading = isRestore ? 'Restore Defaults Script Downloaded' : 'Your Boost Script is Ready';
    var subtitle = isRestore
      ? 'Follow these 3 quick steps to revert Windows settings back to standard defaults:'
      : 'Because browsers cannot launch Administrator terminals directly, run your downloaded script with these 3 steps:';

    return [
      '<div class="modal-backdrop" id="guide-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="guide-modal-title">',
      '  <div class="modal-card">',
      '    <div class="modal-header">',
      '      <div>',
      '        <h2 class="modal-title" id="guide-modal-title">' + heading + '</h2>',
      '      </div>',
      '      <button type="button" class="modal-close" id="guide-modal-close" aria-label="Close guide">',
      '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '      </button>',
      '    </div>',
      '    <p class="tweak-desc" style="margin-bottom: 14px;">' + subtitle + '</p>',
      '    <div class="modal-filename">',
      '      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
      '      <span>' + this.escapeHtml(modalState.filename) + ' (' + modalState.commandCount + ' commands)</span>',
      '    </div>',
      '    <div class="steps-list">',
      '      <div class="step-row">',
      '        <div class="step-num">1</div>',
      '        <div class="step-text">',
      '          <strong>Open the downloaded boost script</strong>',
      '          <span>Double-click <code>' + this.escapeHtml(modalState.filename) + '</code> in your Downloads bar or folder.</span>',
      '        </div>',
      '      </div>',
      '      <div class="step-row">',
      '        <div class="step-num">2</div>',
      '        <div class="step-text">',
      '          <strong>Click "Yes" on the Windows Administrator prompt</strong>',
      '          <span>The built-in UAC snippet automatically requests elevation so system power, network, and registry tweaks apply cleanly.</span>',
      '        </div>',
      '      </div>',
      '      <div class="step-row">',
      '        <div class="step-num">3</div>',
      '        <div class="step-text">',
      '          <strong>Wait for tweaks to finish and restart your PC</strong>',
      '          <span>Review the live progress log in the terminal window, press any key when prompted, and reboot to lock in all changes.</span>',
      '        </div>',
      '      </div>',
      '    </div>',
      '    <div class="modal-footer">',
      '      <button type="button" class="btn btn-secondary" id="guide-modal-inspect">Inspect Commands</button>',
      '      <button type="button" class="btn btn-primary" id="guide-modal-done">Got It</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }
};
