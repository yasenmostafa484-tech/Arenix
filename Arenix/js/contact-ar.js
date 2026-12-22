/* Arabic contact form: builds a WhatsApp message from the fields. */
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
      if (status) status.textContent = 'الاسم والشغل وسطر عن المشروع مطلوبين.';
      var firstEmpty = !name ? form.elements.name : (!business ? form.elements.business : form.elements.message);
      firstEmpty.focus();
      return;
    }

    var text = 'مرحباً أرينكس، أنا ' + name + ' من ' + business + '.\n'
      + 'محتاج: ' + need + '.\n'
      + message;

    if (status) status.textContent = 'بيفتح واتساب ورسالتك جاهزة…';
    window.open('https://wa.me/201500347497?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
})();
