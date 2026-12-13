/* The Android waiting list: one Brevo form per language, so each person's confirmation email is in theirs.
   Each page's own address is also its form's action, for visitors without JavaScript.
   To offer another language, add its form here and its option on every page. */
(function () {
  var FORMS = {
    'en': 'https://58804850.sibforms.com/serve/MUIFAKanjbaPKs6i6wfPS1LtKZgR_lpuNtUtA-d1Vzu6JEnPdrL8mb-ZvvRTdeZeN8NnS153vF1PuTMBJTvNN9Zg_-b-zrI4J4-j1D0UsbuBd40At5VwZB4DlRhtRd0kx0C2wAwSpzLZZPoiCQ8uSQxmPHIvRssdT6djNVB7716Ni-trGJlQ4ADjYfRqJTaAYJdtlZcHrzTnPzD2-A==',
    'zh-Hant': 'https://58804850.sibforms.com/serve/MUIFAK21uvSRoGuTOHWRhNLYmukW4I8mADZGmDFMOz2QI6HoZcxaFjqXFIKbmjSFQQb2e_HHWDd258sb8zXZE4LnHzg1Q7Y3eUpT66IGkIMis4vL6Y2IbkS8MG7LbaeAxQj8M0YXXa7Oqs1nd2oOlMUgRuMk38Fn_QZPswYA7N7szFnrTDoAqNdoZkS9H0l4KWIGRKNJLlo9MFI3qQ==',
    'ja': 'https://58804850.sibforms.com/serve/MUIFANFcIpjfg75QoS7OakpMNNCpbT0ILyDzhufwhMkEhwH-EXRyEWU66uO9ZtlrdqWNCHKe-WWiUGLQDsV7-HvxQXOwIoHYuycAe-25cW46NiKjU8Z8NOpKm7hNNc6O7K0nECZkMMz20YLok7VgoYCHDttJP-5tZ7Dt_REwArDEwkpJ-kfBlISt42_8_acOC6Uk9M8GlEWmscgqsQ==',
    'ko': 'https://58804850.sibforms.com/serve/MUIFANbg_b2wJT8rpYrK44hakCHsCL7mMMu-WDWxCxM-BGmgXVbm3sv3kc55s--qqkMIMKs8QFvJkwLaac2c5tM2BfdLzUiKnuvijF8pAF2jBxF4QjDjyTdeyq0Id5DLYe9qscMxhiJvJSDuKVXTuBfihqQTXWXp81MbjjLi3l8eFQ2Is-tnU1-q2sxbnEpGJcVi9Q2XHBdQt4u6RA==',
    'de': 'https://58804850.sibforms.com/serve/MUIFAHXjjv2UlRVLNpZxBet-DitkolE_lKxux3IDGnsMm2OmE79SYFw0QcZHWK1OHgRW9WcT1eZByCbAOx3kePl7KOwyWwri8zR8P9M3tbVdTcv4Bv_Jgu-R_Yjk66YhKu6eaWMnCKohqdWAh3PzkzHHdUm83jc9e9uACri3CAKMFD95yRmkjSwbFcC0C5owjNxFkjL2gbaRBg_FXQ==',
    'es': 'https://58804850.sibforms.com/serve/MUIFAAYVFMlg5C8fX2PqfEljS1zDgC3ESsLMqtXbt32OMMAtqBBEw4pcRZwIAtUm8dokaRHC4tXmlSazkdDA3Gvem0fi155m1bCn7-JETfF0fAVd3XfKJ1OWrZWdkGPILyP9NpuXUMI-r7K155laQi64WuYTZrH7YPYfXU3YmjlUlwZS0HgbxdHCeDBdAzwSJaLNcN7XLrVukOfQtQ==',
    'fr': 'https://58804850.sibforms.com/serve/MUIFAMB8UZZJbRv7gttgOradF-y-UidLKddSub1XGusdSFk_7LW6TzSaiQf5FUBOHRq2FL3nCo2cS7-ZIv-F-fHiT9iC1FnCFO2OyBLEVr5iLqEblxFKZzHEKkNut0mvFkxPBVM4JYShw8ZMFOwEvEjpZqGXzMf05yP_boBaevunMaeG82ALk6DVotKVHCHfshvjJS8M_rP0c81cMg==',
    'nl': 'https://58804850.sibforms.com/serve/MUIFAErp4nrkztHdI0F3gT8QiXvnrsVJEeeWWdUq6esX9M3BgJ9xgfnvkGoijqebjDREUsQcNipLlkWG7aYPQfxNhESAn0D4K_bOxvwZl4UNaqS7f6UHmC2I1zDjYI2sRzHF6t2pjKHltXgi7lg28zZO55d21iCIYEM6d5fc51TIGnkaBpV0161G0XruvwPPiOIjoBdxXOhPNnzgwQ==',
    'pt-BR': 'https://58804850.sibforms.com/serve/MUIFALTiTYZA3plsMWkJi7N-1VAno4s0TtjYR60gQmKcuoM67qKe5Ty0y9yVENhmB7tNDSIPL9PhPM3bhyIUBYElO1EYqLyipinnGmYZ1GuIBgzYXDi8jX91_O1SfbAJgEykN5mZCqzYvL58fgt_KS3DVyBFYbXVdC3TSzxWHs-5IyCmEKHYYDKz7cb8OkxISj5dfKPJ3XIwsTQ3Vg==',
    'pt-PT': 'https://58804850.sibforms.com/serve/MUIFAE8gUsiTsJvQie7hEvj0_NjzSRLv1izuCRWVQU5ovSmynuvIBMyfE28UBSZ4bQSEE3xDtNC1xJWaBWGw10dEMm3sXtVre7_ntavKHATk_YfCl33PSqtcRBgZHjslYR-YjB1_1eKIdYosLXbqgYHVTY11kcfb01Mv8h384yFu-gwT0hC0bjbzQ19kjGTip40fhfZf3rhNLhZ2Tg=='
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
  var CHECK = {
    'en': '/android/check/',
    'zh-Hant': '/zh-hant/android/check/',
    'ja': '/ja/android/check/',
    'ko': '/ko/android/check/',
    'de': '/de/android/check/',
    'es': '/es/android/check/',
    'fr': '/fr/android/check/',
    'nl': '/nl/android/check/',
    'pt-BR': '/pt-br/android/check/',
    'pt-PT': '/pt-pt/android/check/'
  };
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
