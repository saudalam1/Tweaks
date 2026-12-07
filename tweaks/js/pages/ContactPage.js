window.PulseRig = window.PulseRig || {};

window.PulseRig.ContactPage = {
  SUPPORT_EMAIL: 'saudalam3579@gmail.com',
  WHATSAPP_NUMBER: '923112011747',
  WHATSAPP_DISPLAY: '+92 311 2011747',

  escapeHtml: function (str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  buildWhatsAppUrl: function (values) {
    var lines = [
      'PulseRig Support Message',
      'Name / Gamer Tag: ' + values.name.trim(),
      'Email: ' + values.email.trim(),
      'Topic: ' + values.topic,
      'Message: ' + values.message.trim()
    ];
    return 'https://wa.me/' + this.WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  },

  buildMailtoUrl: function (values) {
    var subject = '[PulseRig] ' + values.topic + ' - ' + values.name.trim();
    var body = [
      'Name / Gamer Tag: ' + values.name.trim(),
      'Email: ' + values.email.trim(),
      'Topic: ' + values.topic,
      '',
      values.message.trim()
    ].join('\n');
    return 'mailto:' + this.SUPPORT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  },

  renderForm: function (formState) {
    var values = formState.values;
    var errors = formState.errors;

    if (formState.submitted) {
      var whatsappUrl = this.buildWhatsAppUrl(values);
      var mailtoUrl = this.buildMailtoUrl(values);
      return [
        '<div class="confirmation-box">',
        '  <div class="confirmation-icon" aria-hidden="true">',
        '    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
        '  </div>',
        '  <h2 class="confirmation-title">Message Ready to Send</h2>',
        '  <p class="tweak-desc">Thanks, <strong>' + this.escapeHtml(values.name) + '</strong>. Use WhatsApp (' + this.WHATSAPP_DISPLAY + ') or email (' + this.SUPPORT_EMAIL + ') below if the chat window did not open automatically.</p>',
        '  <div class="confirmation-meta">',
        '    <div><strong>Topic:</strong> ' + this.escapeHtml(values.topic) + '</div>',
        '    <div style="margin-top: 6px;"><strong>Message:</strong> ' + this.escapeHtml(values.message) + '</div>',
        '  </div>',
        '  <div class="confirmation-actions">',
        '    <a class="btn btn-emerald" href="' + whatsappUrl + '" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>',
        '    <a class="btn btn-primary" href="' + mailtoUrl + '">Send via Email</a>',
        '    <button type="button" class="btn btn-secondary" id="contact-reset-btn">Send Another Message</button>',
        '  </div>',
        '</div>'
      ].join('\n');
    }

    var topics = ['Suggest a Tweak', 'Report an Issue', 'General Question'];
    var topicOptions = topics.map(function (topic) {
      var selected = values.topic === topic ? ' selected' : '';
      return '<option value="' + topic + '"' + selected + '>' + topic + '</option>';
    }).join('');

    return [
      '<form id="contact-form" novalidate>',
      '  <div class="form-grid">',
      '    <div class="form-field">',
      '      <label class="form-label" for="contact-name">Gamer Tag / Name</label>',
      '      <input class="form-input" id="contact-name" name="name" type="text" placeholder="e.g. NovaStrike" value="' + this.escapeHtml(values.name) + '" aria-invalid="' + (errors.name ? 'true' : 'false') + '">',
      '      <span class="field-error" id="error-name">' + this.escapeHtml(errors.name || '') + '</span>',
      '    </div>',
      '    <div class="form-field">',
      '      <label class="form-label" for="contact-email">Email</label>',
      '      <input class="form-input" id="contact-email" name="email" type="email" placeholder="player@example.com" value="' + this.escapeHtml(values.email) + '" aria-invalid="' + (errors.email ? 'true' : 'false') + '">',
      '      <span class="field-error" id="error-email">' + this.escapeHtml(errors.email || '') + '</span>',
      '    </div>',
      '    <div class="form-field form-field-full">',
      '      <label class="form-label" for="contact-topic">Topic</label>',
      '      <select class="form-select" id="contact-topic" name="topic" aria-invalid="' + (errors.topic ? 'true' : 'false') + '">',
               topicOptions,
      '      </select>',
      '      <span class="field-error" id="error-topic">' + this.escapeHtml(errors.topic || '') + '</span>',
      '    </div>',
      '    <div class="form-field form-field-full">',
      '      <div class="form-label-row">',
      '        <label class="form-label" for="contact-message">Message</label>',
      '        <span class="char-counter" id="message-char-count">' + values.message.length + ' / 500</span>',
      '      </div>',
      '      <textarea class="form-textarea" id="contact-message" name="message" maxlength="500" placeholder="Share your PC specs, Windows build, or tweak feedback..." aria-invalid="' + (errors.message ? 'true' : 'false') + '">' + this.escapeHtml(values.message) + '</textarea>',
      '      <span class="field-error" id="error-message">' + this.escapeHtml(errors.message || '') + '</span>',
      '    </div>',
      '  </div>',
      '  <div class="form-actions">',
      '    <button type="submit" class="btn btn-primary btn-lg">Send to WhatsApp &amp; Email</button>',
      '  </div>',
      '</form>'
    ].join('\n');
  },

  renderFaqs: function (faqs, openFaqId) {
    var self = this;
    return faqs.map(function (faq) {
      var isOpen = openFaqId === faq.id;
      return [
        '<div class="faq-item' + (isOpen ? ' is-open' : '') + '">',
        '  <button type="button" class="faq-trigger" aria-expanded="' + (isOpen ? 'true' : 'false') + '" data-action="toggle-faq" data-id="' + faq.id + '">',
        '    <span>' + self.escapeHtml(faq.question) + '</span>',
        '    <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
        '  </button>',
        '  <div class="faq-panel">',
        '    <p>' + self.escapeHtml(faq.answer) + '</p>',
        '  </div>',
        '</div>'
      ].join('\n');
    }).join('\n');
  },

  render: function (formState, faqs, openFaqId) {
    return [
      '<section class="contact-section page-enter">',
      '  <div class="container">',
      '    <div class="contact-shell">',
      '      <div class="contact-card">',
      '        <div class="contact-header">',
      '          <span class="badge badge-cyan" style="margin-bottom: 10px;">Support &amp; Community</span>',
      '          <h1 class="section-title">Contact PulseRig Support</h1>',
      '          <p class="section-subtitle">Suggest a safe Windows optimization, report a command issue, or reach out directly via email or WhatsApp.</p>',
      '          <div class="direct-contact-bar">',
      '            <a class="direct-contact-chip" href="mailto:' + this.SUPPORT_EMAIL + '">',
      '              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      '              <span>' + this.SUPPORT_EMAIL + '</span>',
      '            </a>',
      '            <button type="button" class="direct-contact-chip" id="copy-support-email">',
      '              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
      '              <span>Copy Email</span>',
      '            </button>',
      '            <a class="direct-contact-chip direct-contact-chip-whatsapp" href="https://wa.me/' + this.WHATSAPP_NUMBER + '" target="_blank" rel="noopener noreferrer">',
      '              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
      '              <span>WhatsApp: ' + this.WHATSAPP_DISPLAY + '</span>',
      '            </a>',
      '          </div>',
      '        </div>',
               this.renderForm(formState),
      '      </div>',
      '      <div class="faq-section">',
      '        <div class="section-header">',
      '          <div>',
      '            <h2 class="section-title">Frequently Asked Questions</h2>',
      '            <p class="section-subtitle">Safety guidelines, hardware vs. OS boundaries, and reverting applied changes.</p>',
      '          </div>',
      '        </div>',
      '        <div class="faq-list">',
                 this.renderFaqs(faqs, openFaqId),
      '        </div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }
};
