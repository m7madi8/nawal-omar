(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function bindDubaiRegisterForm() {
    var form = document.getElementById('dubaiRegisterForm');
    if (!form || form.getAttribute('data-bound') === '1') return;
    form.setAttribute('data-bound', '1');

    var statusEl = document.getElementById('regFormStatus');
    var submitBtn = form.querySelector('[data-submit]');

    function lang() {
      return document.documentElement.lang === 'ar' ? 'ar' : 'en';
    }

    function msg(key) {
      var COPY = {
        required: { en: 'This field is required.', ar: 'لازم تعبّي هالحقل.' },
        phone: { en: 'Enter a valid phone number.', ar: 'اكتبي رقم موبايل/واتساب صح.' },
        sending: { en: 'Saving & opening payment…', ar: 'عم نحفظ ونفتح الدفع…' },
        payment_retry: {
          en: 'Registration saved — tap again to retry secure payment.',
          ar: 'انحفظ التسجيل — اضغطي مرة ثانية لإعادة محاولة الدفع.',
        },
        pay_unavailable: {
          en: 'Card payment is temporarily unavailable. Please contact Nawal Yoga.',
          ar: 'الدفع بالبطاقة غير متاح حالياً. تواصلي مع نوال يوغا.',
        },
        error: {
          en: 'Something went wrong. Please try again.',
          ar: 'صار في مشكلة. جرّبي مرة ثانية.',
        },
      };
      var l = lang();
      return (COPY[key] && COPY[key][l]) || '';
    }

    function setError(field, message) {
      var el = document.getElementById('err-' + field);
      if (el) {
        el.hidden = !message;
        el.textContent = message || '';
      }
      var input = form.querySelector('[name="' + field + '"], #' + field);
      if (input) {
        if (message) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
    }

    function normalizePhone(value) {
      var phone = String(value || '')
        .replace(/[\u0660-\u0669]/g, function (d) {
          return String(d.charCodeAt(0) - 0x0660);
        })
        .replace(/[\u06F0-\u06F9]/g, function (d) {
          return String(d.charCodeAt(0) - 0x06f0);
        })
        .trim()
        .replace(/[\s\-().\/\u200e\u200f]/g, '');
      if (phone.indexOf('00') === 0) phone = '+' + phone.slice(2);
      return phone;
    }

    async function sendRegistration(fullName, phone, email, city, note) {
      var now = new Date();
      var retreatLabel =
        lang() === 'ar' ? 'حين تستيقظ · SHE AWAKENS' : 'SHE AWAKENS · حين تستيقظ';
      var payload = {
        id: 'req-dubai-' + now.getTime(),
        source: 'dubai-registration',
        retreatType: retreatLabel,
        submittedAt: now.toISOString(),
        fullName: fullName,
        phone: phone,
        age: '',
        city: city || '',
        reason: 'Shared room · $1,990 per person',
        expectation: email ? 'Email: ' + email : '',
        yogaExperience: '',
        healthStatus: '',
        healthDetails: '',
        activities: [],
        freeNote: note || 'Dubai retreat registration · roomId=shared',
        status: 'pending',
        createdAt: now.toISOString(),
      };

      if (window.nawalRetreatRequest && typeof window.nawalRetreatRequest.submit === 'function') {
        await window.nawalRetreatRequest.submit(payload);
        return payload;
      }

      var res = await fetch('/api/retreat-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        var errBody = await res.json().catch(function () {
          return {};
        });
        throw new Error(errBody.error || 'Registration submit failed');
      }
      return payload;
    }

    if (window.dubaiDepositPay) {
      window.dubaiDepositPay.loadPaymentOptions();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setError('fullName', '');
      setError('phone', '');

      var fullName = document.getElementById('fullName').value.trim();
      var phone = normalizePhone(document.getElementById('phone').value);
      var email = document.getElementById('email').value.trim();
      var city = document.getElementById('city').value.trim();
      var note = document.getElementById('note').value.trim();
      var roomId = 'shared';
      var ok = true;

      if (!fullName) {
        setError('fullName', msg('required'));
        ok = false;
      }
      if (!phone || phone.replace(/\D/g, '').length < 7) {
        setError('phone', msg('phone'));
        ok = false;
      }
      if (!ok) return;

      var pay = window.dubaiDepositPay;
      if (!pay) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = msg('error');
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.setAttribute('data-dubai-sending', '1');
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = msg('sending');
        statusEl.classList.remove('is-error');
      }
      if (window.nawalHypPayLoading) window.nawalHypPayLoading.show('saving');

      pay
        .loadPaymentOptions()
        .then(function () {
          if (!pay.isCardCheckoutAvailable()) {
            if (window.nawalHypPayLoading) window.nawalHypPayLoading.hide();
            if (statusEl) statusEl.textContent = msg('pay_unavailable');
            submitBtn.disabled = false;
            submitBtn.removeAttribute('data-dubai-sending');
            return null;
          }
          return sendRegistration(fullName, phone, email, city, note);
        })
        .then(function (saved) {
          if (!saved) return;
          if (window.nawalHypPayLoading) window.nawalHypPayLoading.show('opening');
          return pay.startCheckout(
            {
              fullName: fullName,
              phone: phone,
              email: email,
              city: city,
              roomId: roomId,
              requestId: saved.id,
              note: note,
            },
            statusEl,
            submitBtn,
          );
        })
        .then(function (redirected) {
          if (redirected) return;
          if (window.nawalHypPayLoading) window.nawalHypPayLoading.hide();
          if (statusEl && statusEl.textContent === msg('sending')) {
            statusEl.textContent = msg('payment_retry');
            statusEl.classList.add('is-error');
          }
        })
        .catch(function () {
          if (window.nawalHypPayLoading) window.nawalHypPayLoading.hide();
          if (statusEl) {
            statusEl.textContent = msg('error');
            statusEl.classList.add('is-error');
          }
        })
        .finally(function () {
          submitBtn.removeAttribute('data-dubai-sending');
          if (window.dubaiDepositPay) {
            window.dubaiDepositPay.refreshSubmitState();
          } else {
            submitBtn.disabled = false;
          }
        });
    });
  }

  ready(bindDubaiRegisterForm);
  window.initDubaiRegistration = bindDubaiRegisterForm;
})();