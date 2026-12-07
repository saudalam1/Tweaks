(function () {
  var App = window.PulseRig;

  var state = {
    route: 'home',
    isMobileMenuOpen: false,
    activeCategory: 'all',
    activePresetId: 'all',
    searchQuery: '',
    copiedId: null,
    copyTimer: null,
    enabledMap: {},
    cardModeMap: {},
    modal: {
      isOpen: false,
      mode: 'boost',
      filename: 'pulserig-gaming-boost.bat',
      commandCount: 0,
      scriptContent: ''
    },
    openFaqId: 'faq-safety',
    contactForm: {
      submitted: false,
      values: {
        name: '',
        email: '',
        topic: 'Suggest a Tweak',
        message: ''
      },
      errors: {}
    }
  };

  App.TWEAKS.forEach(function (tweak) {
    state.enabledMap[tweak.id] = true;
    state.cardModeMap[tweak.id] = 'apply';
  });

  function getEnabledTweaks() {
    return App.TWEAKS.filter(function (tweak) {
      return !!state.enabledMap[tweak.id];
    });
  }

  function detectMatchingPreset() {
    var enabledIds = getEnabledTweaks().map(function (t) { return t.id; }).sort().join(',');
    for (var i = 0; i < App.PRESETS.length; i++) {
      var preset = App.PRESETS[i];
      var targetIds = preset.tweakIds === null
        ? App.TWEAKS.map(function (t) { return t.id; })
        : preset.tweakIds.slice();
      if (targetIds.sort().join(',') === enabledIds) {
        return preset.id;
      }
    }
    return 'custom';
  }

  function applyPreset(presetId) {
    var matched = App.PRESETS.find(function (p) { return p.id === presetId; });
    if (!matched) {
      return;
    }
    App.TWEAKS.forEach(function (tweak) {
      if (matched.tweakIds === null) {
        state.enabledMap[tweak.id] = true;
      } else {
        state.enabledMap[tweak.id] = matched.tweakIds.indexOf(tweak.id) !== -1;
      }
    });
    state.activePresetId = presetId;
  }

  function resolveRouteFromHash() {
    var hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    if (hash === 'tweaks' || hash === 'contact' || hash === 'home') {
      return hash;
    }
    return 'home';
  }

  function navigateTo(route) {
    var validRoute = (route === 'tweaks' || route === 'contact') ? route : 'home';
    state.isMobileMenuOpen = false;
    if (window.location.hash !== '#' + validRoute) {
      window.location.hash = '#' + validRoute;
    } else {
      state.route = validRoute;
      renderApp(true);
    }
  }

  function showToast(message) {
    var region = document.getElementById('toast-region');
    if (!region) {
      return;
    }
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode === region) {
        region.removeChild(toast);
      }
    }, 2800);
  }

  function openScriptPreviewModal() {
    var activeTweaks = getEnabledTweaks();
    if (activeTweaks.length === 0) {
      showToast('Select at least one tweak to preview the compiled script.');
      return;
    }
    var filename = 'pulserig-gaming-boost.bat';
    var content = App.batGenerator.buildBoostScript(activeTweaks);
    state.modal = {
      isOpen: true,
      mode: 'preview',
      filename: filename,
      commandCount: activeTweaks.length,
      scriptContent: content
    };
    renderModal();
  }

  function downloadBoostScript() {
    var activeTweaks = getEnabledTweaks();
    if (activeTweaks.length === 0) {
      showToast('Select at least one tweak before downloading the boost script.');
      return;
    }
    var filename = 'pulserig-gaming-boost.bat';
    var content = App.batGenerator.buildBoostScript(activeTweaks);
    App.batGenerator.triggerDownload(filename, content);
    state.modal = {
      isOpen: true,
      mode: 'boost',
      filename: filename,
      commandCount: activeTweaks.length,
      scriptContent: content
    };
    renderModal();
  }

  function downloadRestoreScript() {
    var filename = 'pulserig-restore-defaults.bat';
    var content = App.batGenerator.buildRestoreScript(App.TWEAKS);
    App.batGenerator.triggerDownload(filename, content);
    state.modal = {
      isOpen: true,
      mode: 'restore',
      filename: filename,
      commandCount: App.TWEAKS.length,
      scriptContent: content
    };
    renderModal();
  }

  function closeModal() {
    state.modal.isOpen = false;
    renderModal();
  }

  function validateContactForm(values) {
    var errors = {};
    var trimmedName = values.name.trim();
    var trimmedEmail = values.email.trim();
    var trimmedMessage = values.message.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your Gamer Tag or name (at least 2 characters).';
    }
    if (!emailPattern.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!values.topic) {
      errors.topic = 'Please select a topic.';
    }
    if (trimmedMessage.length < 10) {
      errors.message = 'Please include at least 10 characters in your message.';
    }
    return errors;
  }

  function renderNavbar() {
    var mount = document.getElementById('navbar-mount');
    if (!mount) {
      return;
    }
    var enabledCount = getEnabledTweaks().length;
    mount.innerHTML = App.Navbar.render(
      state.route,
      enabledCount,
      App.TWEAKS.length,
      state.isMobileMenuOpen
    );
  }

  function renderModal() {
    var mount = document.getElementById('modal-mount');
    if (!mount) {
      return;
    }
    mount.innerHTML = App.GuideModal.render(state.modal);
  }

  function renderTweaksSectionsOnly() {
    var mount = document.getElementById('tweaks-sections-mount');
    if (!mount) {
      renderPage();
      return;
    }
    mount.innerHTML = App.TweaksPage.renderSectionsHtml(
      App.CATEGORIES,
      App.TWEAKS,
      state.enabledMap,
      state.activeCategory,
      state.searchQuery,
      state.copiedId,
      state.cardModeMap
    );
  }

  function renderPage() {
    var mount = document.getElementById('page-mount');
    if (!mount) {
      return;
    }
    if (state.route === 'tweaks') {
      mount.innerHTML = App.TweaksPage.render(
        App.CATEGORIES,
        App.TWEAKS,
        state.enabledMap,
        state.activeCategory,
        state.searchQuery,
        state.copiedId,
        state.cardModeMap
      );
    } else if (state.route === 'contact') {
      mount.innerHTML = App.ContactPage.render(
        state.contactForm,
        App.FAQS,
        state.openFaqId
      );
    } else {
      mount.innerHTML = App.HomePage.render(
        App.TWEAKS,
        App.PRESETS,
        state.enabledMap,
        state.activePresetId
      );
    }
  }

  function renderApp(scrollTop) {
    renderNavbar();
    renderPage();
    renderModal();
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  document.addEventListener('click', function (event) {
    var target = event.target;

    var routeLink = target.closest('[data-route]');
    if (routeLink) {
      event.preventDefault();
      navigateTo(routeLink.getAttribute('data-route'));
      return;
    }

    if (target.closest('#mobile-menu-toggle')) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
      renderNavbar();
      return;
    }

    var presetBtn = target.closest('[data-action="apply-preset"]');
    if (presetBtn) {
      applyPreset(presetBtn.getAttribute('data-preset'));
      renderNavbar();
      renderPage();
      return;
    }

    if (target.closest('#hero-boost-btn') || target.closest('#download-custom-btn') || target.closest('#preview-download-btn')) {
      downloadBoostScript();
      return;
    }

    if (target.closest('#home-preview-btn') || target.closest('#preview-custom-btn')) {
      openScriptPreviewModal();
      return;
    }

    if (target.closest('#preview-copy-btn')) {
      App.clipboard.copyText(state.modal.scriptContent).then(function (ok) {
        showToast(ok ? 'Full .bat script copied to clipboard.' : 'Unable to copy script automatically.');
      });
      return;
    }

    if (target.closest('#hero-inspect-btn')) {
      navigateTo('tweaks');
      return;
    }

    if (target.closest('#download-restore-btn')) {
      downloadRestoreScript();
      return;
    }

    if (target.closest('#toggle-all-tweaks')) {
      var allSelected = getEnabledTweaks().length === App.TWEAKS.length;
      App.TWEAKS.forEach(function (tweak) {
        state.enabledMap[tweak.id] = !allSelected;
      });
      state.activePresetId = detectMatchingPreset();
      renderNavbar();
      renderPage();
      return;
    }

    if (target.closest('#clear-search-btn')) {
      state.searchQuery = '';
      renderPage();
      return;
    }

    var filterBtn = target.closest('[data-action="filter-category"]');
    if (filterBtn) {
      state.activeCategory = filterBtn.getAttribute('data-category');
      renderPage();
      return;
    }

    var modeBtn = target.closest('[data-action="card-cmd-mode"]');
    if (modeBtn) {
      var modeId = modeBtn.getAttribute('data-id');
      var modeVal = modeBtn.getAttribute('data-mode');
      state.cardModeMap[modeId] = modeVal;
      renderTweaksSectionsOnly();
      return;
    }

    var toggleBtn = target.closest('[data-action="toggle-tweak"]');
    if (toggleBtn) {
      var tweakId = toggleBtn.getAttribute('data-id');
      state.enabledMap[tweakId] = !state.enabledMap[tweakId];
      state.activePresetId = detectMatchingPreset();
      renderNavbar();
      renderPage();
      return;
    }

    var copyBtn = target.closest('[data-action="copy-command"]');
    if (copyBtn) {
      var copyId = copyBtn.getAttribute('data-id');
      var matched = App.TWEAKS.find(function (item) { return item.id === copyId; });
      if (matched) {
        var activeMode = state.cardModeMap[copyId] || 'apply';
        var textToCopy = activeMode === 'revert' ? matched.revertCommand : matched.command;
        App.clipboard.copyText(textToCopy).then(function (ok) {
          if (ok) {
            state.copiedId = copyId;
            renderTweaksSectionsOnly();
            showToast((activeMode === 'revert' ? 'Revert' : 'Apply') + ' command copied to clipboard.');
            if (state.copyTimer) {
              clearTimeout(state.copyTimer);
            }
            state.copyTimer = setTimeout(function () {
              state.copiedId = null;
              if (state.route === 'tweaks') {
                renderTweaksSectionsOnly();
              }
            }, 1800);
          } else {
            showToast('Unable to copy automatically. Select the command text manually.');
          }
        });
      }
      return;
    }

    if (target.closest('#copy-support-email')) {
      App.clipboard.copyText(App.ContactPage.SUPPORT_EMAIL).then(function (ok) {
        showToast(ok ? 'Email copied: ' + App.ContactPage.SUPPORT_EMAIL : 'Unable to copy email.');
      });
      return;
    }

    var faqBtn = target.closest('[data-action="toggle-faq"]');
    if (faqBtn) {
      var faqId = faqBtn.getAttribute('data-id');
      state.openFaqId = state.openFaqId === faqId ? null : faqId;
      renderPage();
      return;
    }

    if (target.closest('#contact-reset-btn')) {
      state.contactForm = {
        submitted: false,
        values: {
          name: '',
          email: '',
          topic: 'Suggest a Tweak',
          message: ''
        },
        errors: {}
      };
      renderPage();
      return;
    }

    if (target.closest('#guide-modal-close') || target.closest('#guide-modal-done')) {
      closeModal();
      return;
    }

    if (target.closest('#guide-modal-inspect')) {
      closeModal();
      navigateTo('tweaks');
      return;
    }

    var backdrop = document.getElementById('guide-modal-backdrop');
    if (backdrop && target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('input', function (event) {
    var field = event.target;
    if (field.id === 'tweaks-search-input') {
      state.searchQuery = field.value;
      renderTweaksSectionsOnly();
      return;
    }

    if (!field.closest('#contact-form')) {
      return;
    }
    var name = field.name;
    if (!name) {
      return;
    }
    state.contactForm.values[name] = field.value;
    if (name === 'message') {
      var counter = document.getElementById('message-char-count');
      if (counter) {
        counter.textContent = field.value.length + ' / 500';
      }
    }
    if (state.contactForm.errors[name]) {
      delete state.contactForm.errors[name];
      field.setAttribute('aria-invalid', 'false');
      var errEl = document.getElementById('error-' + name);
      if (errEl) {
        errEl.textContent = '';
      }
    }
  });

  document.addEventListener('change', function (event) {
    var field = event.target;
    if (!field.closest('#contact-form')) {
      return;
    }
    if (field.name) {
      state.contactForm.values[field.name] = field.value;
    }
  });

  document.addEventListener('submit', function (event) {
    if (event.target.id !== 'contact-form') {
      return;
    }
    event.preventDefault();
    var errors = validateContactForm(state.contactForm.values);
    if (Object.keys(errors).length > 0) {
      state.contactForm.errors = errors;
      renderPage();
      return;
    }
    state.contactForm.errors = {};
    state.contactForm.submitted = true;
    var whatsappUrl = App.ContactPage.buildWhatsAppUrl(state.contactForm.values);
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      fetch('https://formsubmit.co/ajax/' + App.ContactPage.SUPPORT_EMAIL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: state.contactForm.values.name.trim(),
          email: state.contactForm.values.email.trim(),
          topic: state.contactForm.values.topic,
          message: state.contactForm.values.message.trim()
        })
      }).catch(function () {});
    }
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    renderPage();
    showToast('Opening WhatsApp & preparing email delivery.');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && state.modal.isOpen) {
      closeModal();
    }
  });

  window.addEventListener('hashchange', function () {
    state.route = resolveRouteFromHash();
    state.isMobileMenuOpen = false;
    renderApp(true);
  });

  state.route = resolveRouteFromHash();
  renderApp(false);
})();
