window.PulseRig = window.PulseRig || {};

window.PulseRig.TweaksPage = {
  getCategoryIcon: function (iconName) {
    var icons = {
      cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
      wifi: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
      layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      zap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    };
    return icons[iconName] || icons.zap;
  },

  escapeHtml: function (str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  renderCard: function (tweak, isEnabled, isCopied, viewMode) {
    var self = this;
    var disabledClass = isEnabled ? '' : ' is-disabled';
    var copyClass = isCopied ? ' is-copied' : '';
    var copyLabel = isCopied ? 'Copied' : 'Copy';
    var showingRevert = viewMode === 'revert';
    var displayedCommand = showingRevert ? tweak.revertCommand : tweak.command;

    return [
      '<article class="tweak-card' + disabledClass + '" data-tweak-id="' + tweak.id + '">',
      '  <div>',
      '    <div class="tweak-card-top">',
      '      <div>',
      '        <div class="tweak-badges">',
      '          <span class="badge badge-safe">' + self.escapeHtml(tweak.badge) + '</span>',
      '          <span class="badge badge-neutral">' + self.escapeHtml(tweak.impact) + '</span>',
      '        </div>',
      '        <h3 class="tweak-title">' + self.escapeHtml(tweak.title) + '</h3>',
      '      </div>',
      '      <button type="button" class="switch-btn" role="switch" aria-checked="' + (isEnabled ? 'true' : 'false') + '" aria-label="Toggle ' + self.escapeHtml(tweak.title) + '" data-action="toggle-tweak" data-id="' + tweak.id + '">',
      '        <span class="switch-thumb"></span>',
      '      </button>',
      '    </div>',
      '    <p class="tweak-desc" style="margin-top: 10px;">' + self.escapeHtml(tweak.description) + '</p>',
      '  </div>',
      '  <div class="command-panel">',
      '    <div class="command-panel-header">',
      '      <div class="command-mode-tabs">',
      '        <button type="button" class="command-mode-tab' + (!showingRevert ? ' is-active' : '') + '" data-action="card-cmd-mode" data-id="' + tweak.id + '" data-mode="apply">Apply CMD</button>',
      '        <button type="button" class="command-mode-tab is-revert' + (showingRevert ? ' is-active' : '') + '" data-action="card-cmd-mode" data-id="' + tweak.id + '" data-mode="revert">Revert CMD</button>',
      '      </div>',
      '      <button type="button" class="copy-btn' + copyClass + '" data-action="copy-command" data-id="' + tweak.id + '">',
      '        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
      '        <span>' + copyLabel + '</span>',
      '      </button>',
      '    </div>',
      '    <div class="command-box">',
      '      <pre class="command-code"><code>' + self.escapeHtml(displayedCommand) + '</code></pre>',
      '    </div>',
      '  </div>',
      '</article>'
    ].join('\n');
  },

  renderSectionsHtml: function (categories, tweaks, enabledMap, activeCategory, searchQuery, copiedId, cardModeMap) {
    var self = this;
    var query = (searchQuery || '').trim().toLowerCase();

    var visibleCategories = activeCategory === 'all'
      ? categories
      : categories.filter(function (cat) { return cat.id === activeCategory; });

    var sections = [];
    visibleCategories.forEach(function (cat) {
      var catTweaks = tweaks.filter(function (t) {
        if (t.category !== cat.id) {
          return false;
        }
        if (!query) {
          return true;
        }
        return (
          t.title.toLowerCase().indexOf(query) !== -1 ||
          t.description.toLowerCase().indexOf(query) !== -1 ||
          t.command.toLowerCase().indexOf(query) !== -1 ||
          t.revertCommand.toLowerCase().indexOf(query) !== -1
        );
      });

      if (catTweaks.length === 0) {
        return;
      }

      var catEnabled = catTweaks.filter(function (t) { return !!enabledMap[t.id]; }).length;
      var cardsHtml = catTweaks.map(function (tweak) {
        return self.renderCard(tweak, !!enabledMap[tweak.id], copiedId === tweak.id, cardModeMap[tweak.id] || 'apply');
      }).join('\n');

      sections.push([
        '<section class="category-section" aria-labelledby="cat-' + cat.id + '">',
        '  <div class="category-header">',
        '    <div class="category-title-wrap">',
        '      <div class="category-icon" aria-hidden="true">' + self.getCategoryIcon(cat.icon) + '</div>',
        '      <div>',
        '        <h2 class="category-title" id="cat-' + cat.id + '">' + self.escapeHtml(cat.title) + '</h2>',
        '        <p class="tweak-desc">' + self.escapeHtml(cat.description) + '</p>',
        '      </div>',
        '    </div>',
        '    <span class="category-count">' + catEnabled + ' / ' + catTweaks.length + ' enabled</span>',
        '  </div>',
        '  <div class="tweaks-grid">',
             cardsHtml,
        '  </div>',
        '</section>'
      ].join('\n'));
    });

    if (sections.length === 0) {
      return [
        '<div class="empty-state">',
        '  <h3 class="tweak-title" style="margin-bottom: 8px;">No matching tweaks found</h3>',
        '  <p class="tweak-desc" style="margin-bottom: 16px;">Try another keyword like powercfg, netsh, Game DVR, or clear the search filter.</p>',
        '  <button type="button" class="btn btn-secondary" id="clear-search-btn">Reset Search</button>',
        '</div>'
      ].join('\n');
    }

    return sections.join('\n');
  },

  render: function (categories, tweaks, enabledMap, activeCategory, searchQuery, copiedId, cardModeMap) {
    var self = this;
    var totalCount = tweaks.length;
    var enabledCount = tweaks.filter(function (item) {
      return !!enabledMap[item.id];
    }).length;

    var filterTabs = [{ id: 'all', title: 'All Categories' }].concat(categories).map(function (cat) {
      var activeClass = activeCategory === cat.id ? ' is-active' : '';
      return '<button type="button" class="filter-tab' + activeClass + '" data-action="filter-category" data-category="' + cat.id + '">' + self.escapeHtml(cat.title) + '</button>';
    }).join('');

    var sectionsHtml = this.renderSectionsHtml(categories, tweaks, enabledMap, activeCategory, searchQuery, copiedId, cardModeMap);

    return [
      '<div class="page-enter">',
      '  <section class="page-top-banner">',
      '    <div class="container">',
      '      <span class="badge badge-cyan" style="margin-bottom: 10px;">Open Command Inspector</span>',
      '      <h1 class="section-title">Tweaks &amp; Windows Commands</h1>',
      '      <p class="section-subtitle">Inspect both Apply and Revert commands on any card, filter by subsystem, preview the compiled batch script, or download your custom .bat file.</p>',
      '    </div>',
      '  </section>',
      '  <div class="action-bar-wrap">',
      '    <div class="container">',
      '      <div class="action-bar">',
      '        <div class="action-bar-info">',
      '          <span class="selection-counter">Selected: <strong>' + enabledCount + ' / ' + totalCount + '</strong></span>',
      '          <button type="button" class="btn btn-ghost" id="toggle-all-tweaks">' + (enabledCount === totalCount ? 'Deselect All' : 'Select All') + '</button>',
      '          <button type="button" class="btn btn-ghost" id="preview-custom-btn"' + (enabledCount === 0 ? ' disabled' : '') + '>Preview .bat</button>',
      '        </div>',
      '        <div class="action-bar-buttons">',
      '          <button type="button" class="btn btn-emerald" id="download-restore-btn">',
      '            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
      '            <span>Download Restore Defaults Script</span>',
      '          </button>',
      '          <button type="button" class="btn btn-primary" id="download-custom-btn"' + (enabledCount === 0 ? ' disabled' : '') + '>',
      '            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      '            <span>Download Custom Boost Script</span>',
      '          </button>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '  <div class="container">',
      '    <div class="tweaks-controls">',
      '      <div class="filter-tabs" role="tablist" aria-label="Filter tweaks by category">',
               filterTabs,
      '      </div>',
      '      <div class="search-box">',
      '        <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
      '        <input type="search" class="search-input" id="tweaks-search-input" placeholder="Search tweaks or commands..." value="' + self.escapeHtml(searchQuery || '') + '" aria-label="Search tweaks or commands">',
      '      </div>',
      '    </div>',
      '    <div id="tweaks-sections-mount">',
             sectionsHtml,
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }
};
