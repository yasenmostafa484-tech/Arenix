/**
 * ARENIX INQUIRY TERMINAL & MODAL HANDLER
 * Interactive project configuration modal routing directly to WhatsApp or Email.
 */

(function () {
  'use strict';

  const modal = document.getElementById('inquiryModal');
  const openButtons = document.querySelectorAll('.open-inquiry-modal');
  const closeButton = document.getElementById('closeInquiryModal');
  const inquiryForm = document.getElementById('inquiryForm');

  if (!modal) return;

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input, select, textarea');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal();
    });
  });

  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Project Type Selection Pills
  const typePills = document.querySelectorAll('.type-pill');
  let selectedType = 'Digital Experience';

  typePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      typePills.forEach(function (p) { p.classList.remove('selected'); });
      this.classList.add('selected');
      selectedType = this.getAttribute('data-type') || this.textContent;
    });
  });

  const WHATSAPP_NUMBER = '201500347497';

  // Form values are user input that ends up inside a wa.me URL, so cap their
  // length and strip control characters before they are composed.
  function cleanSingleLine(value, maxLength) {
    return String(value == null ? '' : value)
      .replace(/[\u0000-\u001F\u007F]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength);
  }

  function cleanMultiline(value, maxLength) {
    return String(value == null ? '' : value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, ' ')
      .replace(/\r\n?/g, '\n')
      .trim()
      .slice(0, maxLength);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value);
  }

  function isValidContact(value) {
    if (isValidEmail(value)) return true;
    const digits = value.replace(/[^0-9]/g, '');
    return /^[+()0-9\s.-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
  }

  function isValidHttpUrl(value) {
    let candidate = value;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(candidate)) {
      candidate = 'https://' + candidate;
    }
    let parsed;
    try {
      parsed = new URL(candidate);
    } catch (err) {
      return false;
    }
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.indexOf('.') !== -1;
  }

  // Show the browser's own validation bubble on a field without adding markup.
  function flagField(field, message) {
    if (!field) return;
    field.setCustomValidity(message);
    field.reportValidity();
    field.addEventListener('input', function clearInvalid() {
      field.setCustomValidity('');
      field.removeEventListener('input', clearInvalid);
    });
    field.focus();
  }

  function buildWhatsAppUrl(lines) {
    const body = lines.join('\n');
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(body);
  }

  // Form submission: compose message to WhatsApp or Email
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameField = document.getElementById('inquiryName');
      const contactField = document.getElementById('inquiryContact');
      const detailsField = document.getElementById('inquiryDetails');

      const name = cleanSingleLine(nameField ? nameField.value : '', 80);
      const contact = cleanSingleLine(contactField ? contactField.value : '', 120);
      const message = cleanMultiline(detailsField ? detailsField.value : '', 1200);

      if (!name) {
        flagField(nameField, 'Please enter your name or company.');
        return;
      }

      if (!isValidContact(contact)) {
        flagField(contactField, 'Enter a valid email address or phone number.');
        return;
      }

      const fullMessage = [
        'Hello ARENIX,',
        '',
        'I would like to start a project.',
        '- Name: ' + name,
        '- Contact: ' + contact,
        '- Project Type: ' + cleanSingleLine(selectedType, 60),
        '- Details: ' + (message || 'N/A')
      ].join('\n');

      // Open WhatsApp with the encoded message
      window.open(buildWhatsAppUrl([fullMessage]), '_blank');

      closeModal();
    });
  }

  // Audit Form Submission (Free Website Audit Page)
  const auditForm = document.getElementById('auditForm');
  if (auditForm) {
    auditForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameField = document.getElementById('auditName');
      const emailField = document.getElementById('auditEmail');
      const urlField = document.getElementById('auditUrl');

      const name = cleanSingleLine(nameField ? nameField.value : '', 80);
      const email = cleanSingleLine(emailField ? emailField.value : '', 120);
      const url = cleanSingleLine(urlField ? urlField.value : '', 200);

      if (!name) {
        flagField(nameField, 'Please enter your name.');
        return;
      }

      if (!isValidEmail(email)) {
        flagField(emailField, 'Enter a valid email address.');
        return;
      }

      if (!isValidHttpUrl(url)) {
        flagField(urlField, 'Enter a valid website address, for example https://yourcompany.com');
        return;
      }

      const fullMessage = [
        'Hello ARENIX,',
        '',
        'I would like to request a Free Website Audit.',
        '- Name: ' + name,
        '- Email: ' + email,
        '- Website URL: ' + url
      ].join('\n');

      window.open(buildWhatsAppUrl([fullMessage]), '_blank');
    });
  }
})();

