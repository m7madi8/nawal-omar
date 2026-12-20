(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var form = document.getElementById('morRegisterForm');
    if (!form || form.getAttribute('data-bound') === '1') return;
    form.setAttribute('data-bound', '1');

    var statusEl = form.querySelector('[data-form-status]');
    var successEl = document.querySelector('[data-form-success]');
    var submitBtn = form.querySelector('.mor-form__submit');

    function lang() {
      return document.documentElement.lang === 'ar' ? 'ar' : 'en';
    }

    function msg(key) {
      var COPY = {
        required: { en: 'This field is required.', ar: 'لازم تعبّي هالحقل.' },
        phone: { en: 'Enter a valid phone number.', ar: 'اكتبي رقم موبايل/واتساب صح.' },
        room: { en: 'Please choose a room.', ar: 'اختاري نوع الغرفة.' },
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
      var el = form.querySelector('[data-field="' + field + '"]');
      if (el) {
        el.hidden = !message;
        el.textContent = message || '';
      }
      var input =
        field === 'roomId'
          ? form.querySelector('input[name="roomId"]:checked') ||
            form.querySelector('input[name="roomId"]')
          : form.querySelector('[name="' + field + '"], #' + field);
      if (input && field !== 'roomId') {
        if (message) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
      var grp = document.getElementById('mor-form-rooms');
      if (grp && field === 'roomId') {
        grp.classList.toggle('mor-form__field--invalid', !!message);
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

    function roomLabel(roomId) {
      var input = form.querySelector('input[name="roomId"][value="' + roomId + '"]');
      if (!input) return roomId;
      var label = input.closest('label');
      if (!label) return roomId;
      var nameEl = label.querySelector('.mor-form__room-name');
      return nameEl ? nameEl.textContent.trim() : roomId;
    }

    function selectRoom(roomId) {
      if (!roomId) return;
      var input = form.querySelector('input[name="roomId"][value="' + roomId + '"]');
      if (input) input.checked = true;
    }

    document.querySelectorAll('[data-mor-room]').forEach(function (link) {
      link.addEventListener('click', function () {
        var roomId = link.getAttribute('data-mor-room');
        selectRoom(roomId);
        try {
          sessionStorage.setItem('mor-pending-room', roomId);
        } catch (_e) {}
      });
    });

    try {
      var pending = sessionStorage.getItem('mor-pending-room');
      if (pending) {
        selectRoom(pending);
        sessionStorage.removeItem('mor-pending-room');
      }
    } catch (_e2) {}

    async function sendRegistration(fullName, phone, roomId, email, city, note) {
      var now = new Date();
      var retreatLabel =
        lang() === 'ar'
          ? 'بين ما كنتُ وما أُصبح · المغرب 2027'
          : 'The Art of Becoming · Morocco 2027';
      var payload = {
        id: 'req-mor-' + now.getTime(),
        source: 'morocco-registration',
        retreatType: retreatLabel,
        submittedAt: now.toISOString(),
        fullName: fullName,
        phone: phone,
        age: '',
        city: city || '',
        reason: 'Room: ' + roomLabel(roomId),
        expectation: email ? 'Email: ' + email : '',
        yogaExperience: '',
        healthStatus: '',
        healthDetails: '',
        activities: [],
        freeNote: note || 'Morocco 2027 registration · roomId=' + roomId,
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

    if (window.moroccoDepositPay) {
      window.moroccoDepositPay.loadPaymentOptions();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setError('fullName', '');
      setError('phone', '');
      setError('roomId', '');

      var fullName = document.getElementById('morFullName').value.trim();
      var phone = normalizePhone(document.getElementById('morPhone').value);
      var email = document.getElementById('morEmail').value.trim();
      var city = document.getElementById('morCity').value.trim();
      var note = document.getElementById('morNote').value.trim();
      var roomInput = form.querySelector('input[name="roomId"]:checked');
      var roomId = roomInput ? roomInput.value : '';
      var ok = true;

      if (!fullName) {
        setError('fullName', msg('required'));
        ok = false;
      }
      if (!phone || phone.replace(/\D/g, '').length < 7) {
        setError('phone', msg('phone'));
        ok = false;
      }
      if (!roomId) {
        setError('roomId', msg('room'));
        ok = false;
      }
      if (!ok) return;

      var pay = window.moroccoDepositPay;
      if (!pay) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = msg('error');
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.setAttribute('data-mor-sending', '1');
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
            submitBtn.removeAttribute('data-mor-sending');
            return null;
          }
          return sendRegistration(fullName, phone, roomId, email, city, note);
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
          submitBtn.removeAttribute('data-mor-sending');
          if (window.moroccoDepositPay) {
            window.moroccoDepositPay.refreshSubmitState();
          } else {
            submitBtn.disabled = false;
          }
        });
    });

    if (form.getAttribute('data-pay-retry') === '1' && window.moroccoDepositPay) {
      form.removeAttribute('data-pay-retry');
    }
  });
})();