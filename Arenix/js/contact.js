/* Contact form: builds a WhatsApp message from the fields.
   No backend, no fake success message — the visitor sends it themselves. */
(function () {
  'use strict';

  var form = document.getElementById('project-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = form.elements.name.value.trim();
    var business = form.elements.business.value.trim();
    var need = form.elements.need.value;
    var message = form.elements.message.value.trim();

    if (!name || !business || !message) {
      if (status) status.textContent = 'Name, business and a line about the project are needed.';
      var firstEmpty = !name ? form.elements.name : (!business ? form.elements.business : form.elements.message);
      firstEmpty.focus();
      return;
    }

    var text = 'Hello ARENIX, I\'m ' + name + ' from ' + business + '.\n'
      + 'I need: ' + need + '.\n'
      + message;

    if (status) status.textContent = 'Opening WhatsApp with your message…';
    window.open('https://wa.me/201500347497?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
})();
