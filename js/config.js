window.GB_CONFIG = {
  whatsappUrl: 'https://wa.me/message/VNRHBH55QPZSE1',
  webhookUrl: 'https://ranporentalai.app.n8n.cloud/webhook/3f59d6da-c1ef-4bbb-9796-d69aa1a13614',
  gaId: 'G-9R5LL9S4LY'
};

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = window.GB_CONFIG.whatsappUrl;
    a.addEventListener('click', function () {
      if (typeof gtag === 'function') {
        gtag('event', 'whatsapp_click', { page_language: document.documentElement.lang });
      }
    });
  });

  document.querySelectorAll('[data-gmp]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof gtag === 'function') {
        gtag('event', 'get_my_price_click', {
          location: a.getAttribute('data-gmp'),
          page_language: document.documentElement.lang
        });
      }
    });
  });
});
