window.PulseRig = window.PulseRig || {};

window.PulseRig.Navbar = {
  render: function (activeRoute, enabledCount, totalCount, isMobileOpen) {
    var navItems = [
      { id: 'home', label: 'Home' },
      { id: 'tweaks', label: 'Tweaks & Commands' },
      { id: 'contact', label: 'Contact' }
    ];

    var linksHtml = navItems.map(function (item) {
      var activeClass = item.id === activeRoute ? ' is-active' : '';
      return '<a href="#' + item.id + '" class="nav-link' + activeClass + '" data-route="' + item.id + '">' + item.label + '</a>';
    }).join('');

    var mobileLinksHtml = navItems.map(function (item) {
      var activeClass = item.id === activeRoute ? ' is-active' : '';
      return '<a href="#' + item.id + '" class="nav-link' + activeClass + '" data-route="' + item.id + '">' + item.label + '</a>';
    }).join('');

    return [
      '<div class="site-header">',
      '  <div class="container navbar-inner">',
      '    <a href="#home" class="brand-link" data-route="home">',
      '      <span class="brand-mark" aria-hidden="true">',
      '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      '      </span>',
      '      <span>Pulse<span class="brand-accent">Rig</span></span>',
      '    </a>',
      '    <nav class="nav-links" aria-label="Primary">',
             linksHtml,
      '    </nav>',
      '    <div class="nav-cta-group">',
      '      <div class="nav-status-pill" title="Active optimization tweaks">',
      '        <span class="status-dot" aria-hidden="true"></span>',
      '        <span>' + enabledCount + '/' + totalCount + ' Tweaks Active</span>',
      '      </div>',
      '    </div>',
      '    <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="' + (isMobileOpen ? 'true' : 'false') + '">',
      '      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
             isMobileOpen
               ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
               : '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
      '      </svg>',
      '    </button>',
      '  </div>',
      '</div>',
      '<nav class="mobile-drawer' + (isMobileOpen ? ' is-open' : '') + '" aria-label="Mobile navigation">',
           mobileLinksHtml,
      '</nav>'
    ].join('\n');
  }
};
