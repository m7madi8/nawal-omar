(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var form = document.getElementById('nyfRegisterForm');
    if (!form || form.getAttribute('data-bound') === '1') return;
    form.setAttribute('data-bound', '1');

    var statusEl = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('.str-form__submit');

    function lang() {
      return document.documentElement.lang === 'ar' ? 'ar' : 'en';
    }

    function msg(key) {
      var COPY = {
        required: { en: 'This field is required.', ar: 'لازم تعبّي هالحقل.' },
        phone: { en: 'Enter a valid phone number.', ar: 'اكتبي رقم موبايل/واتساب صح.' },
        date_required: { en: 'Please select a retreat date.', ar: 'اختاري موعد الخلوة.' },
        sending: { en: 'Saving & opening payment…', ar: 'عم نحفظ ونفتح الدفع…' },
        payment_retry: {
          en: 'Registration saved — tap again to retry secure payment.',
          ar: 'انحفظ التسجيل — اضغطي مرة ثانية لإعادة محاولة الدفع.',
        },
        error: {
          en: 'Something went wrong. Please try again or message Nawal on WhatsApp.',
          ar: 'صار في مشكلة. جرّبي مرة ثانية أو تواصلي مع نوال على واتساب.',
        },
        pay_unavailable: {
          en: 'Card payment is temporarily unavailable. Please contact Nawal on WhatsApp.',
          ar: 'الدفع بالبطاقة غير متاح حالياً. تواصلي مع نوال على واتساب.',
        },
      };
      var l = lang();
      return (COPY[key] && COPY[key][l]) || '';
    }

    function setError(field, message) {
      var el = form.querySelector('[data-field="' + field + '"]');
      if (!el) return;
      el.hidden = !message;
      el.textContent = message || '';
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

    async function sendRegistration(fullName, phone, note, selectedDate) {
      var now = new Date();
      var retreatLabel = lang() === 'ar' ? 'خلوة ملامح عامٍ جديد' : 'Features of a New Year';
      var dateLabel = '';
      if (selectedDate === 'friday-2026-12-18') {
        dateLabel = lang() === 'ar' ? 'الجمعة 18 ديسمبر 2026' : 'Friday 18 December 2026';
      } else if (selectedDate === 'saturday-2026-12-19') {
        dateLabel = lang() === 'ar' ? 'السبت 19 ديسمبر 2026' : 'Saturday 19 December 2026';
      }
      var payload = {
        id: 'req-nyf-' + now.getTime(),
        source: 'new-year-features-registration',
        retreatType: retreatLabel,
        submittedAt: now.toISOString(),
        fullName: fullName,
        phone: phone,
        age: '',
        city: 'Yarka',
        reason: dateLabel + ' day retreat',
        expectation: '',
        yogaExperience: '',
        healthStatus: '',
        healthDetails: '',
        activities: [],
        freeNote: note || 'New year features retreat · 595 ILS',
        status: 'pending',
        createdAt: now.toISOString(),
        retreatDate: selectedDate,
      };

      var res = await fetch('/api/retreat-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        var errBody = await res.json().catch(function () {
          return {};
        });
        var err = new Error(errBody.error || 'Registration submit failed');
        err.code = errBody.code || '';
        throw err;
      }
      return payload;
    }

    if (window.nyfRetreatPay) {
      window.nyfRetreatPay.loadPaymentOptions();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setError('fullName', '');
      setError('phone', '');
      setError('retreatDate', '');

      var fullName = document.getElementById('nyfName').value.trim();
      var phone = normalizePhone(document.getElementById('nyfPhone').value);
      var note = document.getElementById('nyfNote').value.trim();
      var selectedDateInput = form.querySelector('input[name="retreatDate"]:checked');
      var selectedDate = selectedDateInput ? selectedDateInput.value : '';
      var ok = true;
      if (!fullName) {
        setError('fullName', msg('required'));
        ok = false;
      }
      if (!phone || phone.replace(/\D/g, '').length < 7) {
        setError('phone', msg('phone'));
        ok = false;
      }
      if (!selectedDate) {
        setError('retreatDate', msg('date_required'));
        ok = false;
      }
      if (!ok) return;

      var pay = window.nyfRetreatPay;
      if (!pay) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = msg('error');
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.setAttribute('data-nyf-sending', '1');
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
            submitBtn.removeAttribute('data-nyf-sending');
            return null;
          }
          return sendRegistration(fullName, phone, note, selectedDate);
        })
        .then(function (saved) {
          if (!saved) return;
          if (window.nawalHypPayLoading) window.nawalHypPayLoading.show('opening');
          return pay.startCheckout(
            {
              fullName: fullName,
              phone: phone,
              email: '',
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
        .catch(function (err) {
          if (window.nawalHypPayLoading) window.nawalHypPayLoading.hide();
          if (statusEl) {
            var pay = window.nyfRetreatPay;
            var text = msg('error');
            if (pay && pay.mapApiError) {
              text = pay.mapApiError({ code: err && err.code, error: err && err.message }, false);
            } else if (err && err.message) {
              text = err.message;
            }
            statusEl.textContent = text;
            statusEl.classList.add('is-error');
          }
        })
        .finally(function () {
          submitBtn.removeAttribute('data-nyf-sending');
          if (pay) pay.refreshSubmitState();
        });
    });
  });
})();