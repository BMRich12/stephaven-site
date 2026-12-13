/* The Android waiting list: one Brevo form per language, so each person's confirmation email is in theirs.
   Each page's own address is also its form's action, for visitors without JavaScript.
   To offer another language, add its form here and its option on every page. */
(function () {
  var FORMS = {
    'en': 'https://58804850.sibforms.com/serve/MUIFAKanjbaPKs6i6wfPS1LtKZgR_lpuNtUtA-d1Vzu6JEnPdrL8mb-ZvvRTdeZeN8NnS153vF1PuTMBJTvNN9Zg_-b-zrI4J4-j1D0UsbuBd40At5VwZB4DlRhtRd0kx0C2wAwSpzLZZPoiCQ8uSQxmPHIvRssdT6djNVB7716Ni-trGJlQ4ADjYfRqJTaAYJdtlZcHrzTnPzD2-A==',
    'zh-Hant': 'https://58804850.sibforms.com/serve/MUIFAK21uvSRoGuTOHWRhNLYmukW4I8mADZGmDFMOz2QI6HoZcxaFjqXFIKbmjSFQQb2e_HHWDd258sb8zXZE4LnHzg1Q7Y3eUpT66IGkIMis4vL6Y2IbkS8MG7LbaeAxQj8M0YXXa7Oqs1nd2oOlMUgRuMk38Fn_QZPswYA7N7szFnrTDoAqNdoZkS9H0l4KWIGRKNJLlo9MFI3qQ==',
    'ja': '',
    'ko': '',
    'de': '',
    'es': '',
    'fr': '',
    'nl': '',
    'pt-BR': '',
    'pt-PT': ''
  };
  var form = document.querySelector('.join');
  if (!form) return;
  var language = form.querySelector('#language');

  Array.prototype.slice.call(language.options).forEach(function (o) {
    if (!FORMS[o.value]) o.remove();
  });
  function aim() {
    var address = FORMS[language.value];
    if (address) form.action = address;
  }
  language.addEventListener('change', aim);
  aim();

  function say(which) {
    ['bad', 'failed'].forEach(function (c) { form.querySelector('.' + c).hidden = c !== which; });
  }
  /* On success Brevo redirects to our "check your email" page; on a mistake it answers with JSON. We stop at the
     redirect and go to the page ourselves, in the language the email will be in. */
  var CHECK = { 'en': '/android/check/', 'zh-Hant': '/zh-hant/android/check/' };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    aim();
    var button = form.querySelector('button');
    button.disabled = true;
    say('');
    fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)), redirect: 'manual' })
      .then(function (r) { return r.type === 'opaqueredirect' ? { success: true } : r.json(); })
      .then(function (answer) {
        if (answer.success) location.href = CHECK[language.value] || CHECK.en;
        else { button.disabled = false; say(answer.errors && answer.errors.EMAIL ? 'bad' : 'failed'); }
      })
      .catch(function () { button.disabled = false; say('failed'); });
  });
})();
