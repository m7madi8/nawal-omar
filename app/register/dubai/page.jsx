import { notFound } from 'next/navigation';
import LegacyPage from '@/components/LegacyPage';
import { DUBAI_DEPOSIT_USD } from '@/lib/commerce/constants';
import { DUBAI_PUBLIC_ENABLED } from '@/lib/dubai/public';

export const metadata = {
  title: 'التسجيل | حين تستيقظ · SHE AWAKENS',
  description: 'Registration and $400 deposit for the SHE AWAKENS retreat in Umm Al Quwain.',
};

const WA_NUMBER = '972522496366';

const err = (key) => `<p class="field-error" id="err-${key}" aria-live="polite"></p>`;

const html = `
  <main class="wadi-reg ny-inner">
    <div class="wadi-reg-top">
      <a class="back-link" href="/dubai" data-t="backLink">العودة إلى صفحة الريتريت</a>
      <div class="lang-switcher" role="group" aria-label="Language">
        <button type="button" data-lang-set="ar" class="is-active">AR</button>
        <button type="button" data-lang-set="en">EN</button>
      </div>
    </div>
    <section class="card">
      <h1 data-t="title">التسجيل | حين تستيقظ · SHE AWAKENS</h1>
      <p class="lead" data-t="lead1">عبّي بياناتكِ وادفعي عربون $${DUBAI_DEPOSIT_USD} عبر الموقع لتثبيت مكانكِ.</p>
      <div class="reg-summary">
        <p class="reg-summary__row">
          <bdi dir="ltr">22 – 24 يناير 2027</bdi>
          <span class="reg-summary__sep" aria-hidden="true">·</span>
          <bdi data-t="noteDuration">3 أيام · ليلتان</bdi>
          <span class="reg-summary__sep" aria-hidden="true">·</span>
          <bdi lang="en">LUXEGLAMP UAQ · Umm Al Quwain</bdi>
        </p>
        <p class="reg-summary__row reg-summary__row--prices">
          <bdi data-t="priceShared">غرفة مشتركة — $1,990 للشخص</bdi>
          <span class="reg-summary__sep" aria-hidden="true">·</span>
          <bdi data-t="depositLine">العربون $${DUBAI_DEPOSIT_USD}</bdi>
        </p>
      </div>

      <form id="dubaiRegisterForm" data-ny-thanks="off" novalidate data-dubai-deposit-usd="${DUBAI_DEPOSIT_USD}" data-dubai-item-id="dubai">
        <input type="hidden" name="roomId" value="shared">
        <p class="reg-required-note" data-t="requiredNote">جميع الحقول المعلّمة مطلوبة.</p>

        <div class="reg-hp" aria-hidden="true">
          <label for="regWebsite">Website</label>
          <input id="regWebsite" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>

        <fieldset class="form-section reg-step" aria-labelledby="stepTitle1">
          <h2 class="section-title" id="stepTitle1" tabindex="-1" data-t="secBasic">بياناتكِ</h2>
          <div class="grid">
            <div class="field">
              <label for="fullName" data-t="fullName">الاسم الكامل</label>
              <input id="fullName" name="الاسم الكامل" type="text" autocomplete="name" autocapitalize="words" enterkeyhint="next" required aria-describedby="err-fullName">
              ${err('fullName')}
            </div>
            <div class="field">
              <label for="phone" data-t="phone">رقم الهاتف (واتساب)</label>
              <p class="field-hint" id="hint-phone" data-t="phoneHint">مع رمز الدولة، مثل +972 أو +971</p>
              <input id="phone" name="رقم الهاتف" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" enterkeyhint="next" required aria-describedby="hint-phone err-phone">
              ${err('phone')}
            </div>
            <div class="field">
              <label for="email" data-t="email">البريد الإلكتروني (اختياري)</label>
              <input id="email" name="email" type="email" autocomplete="email" dir="ltr" enterkeyhint="next">
            </div>
            <div class="field">
              <label for="city" data-t="city">المدينة / مكان الإقامة</label>
              <input id="city" name="مكان السكن" type="text" autocomplete="address-level2" enterkeyhint="next">
            </div>
            <div class="field field--full">
              <label for="note" data-t="note">ملاحظة (اختياري)</label>
              <textarea id="note" name="note" rows="3" data-t="notePlaceholder"></textarea>
            </div>
          </div>

          <div id="hypPayMethodsMount" class="hyp-pay-methods-mount"></div>

          <div class="reg-assure">
            <p><strong data-t="nextTitle">ماذا بعد؟</strong> <span data-t="nextText">بعد دفع العربون ستنتقلين إلى صفحة تأكيد مع إيصال. سنتواصل معكِ قريباً لإتمام التفاصيل.</span></p>
            <p class="reg-assure__privacy" data-t="privacy">نستخدم بياناتكِ فقط للتواصل بخصوص الريتريت.</p>
          </div>
        </fieldset>

        <p class="reg-form-status" id="regFormStatus" role="status" aria-live="polite" hidden></p>

        <div class="actions reg-nav">
          <button type="submit" class="reg-btn" data-submit data-t="submitWithPay">سجّلي وادفعي عربون $${DUBAI_DEPOSIT_USD} بأمان</button>
        </div>
      </form>

      <div class="contact" id="contactBox">
        <span data-t="contactLead">للاستفسار:</span>
        <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer" dir="ltr">WhatsApp</a>
      </div>
    </section>
  </main>
`;

const I18N_SNIPPET = `
window.DUBAI_REG_I18N = {
  en: {
    backLink: 'Back to retreat page',
    title: 'Registration | SHE AWAKENS · حين تستيقظ',
    lead1: 'Enter your details and pay the $${DUBAI_DEPOSIT_USD} deposit online to secure your place.',
    noteDuration: '3 days · 2 nights',
    priceShared: 'Shared room — $1,990 per person',
    depositLine: 'Deposit $${DUBAI_DEPOSIT_USD}',
    requiredNote: 'Required fields are marked.',
    secBasic: 'Your details',
    fullName: 'Full name',
    phone: 'Phone (WhatsApp)',
    phoneHint: 'With country code, e.g. +971 or +972',
    email: 'Email (optional)',
    city: 'City / residence',
    note: 'Note (optional)',
    nextTitle: 'What happens next?',
    nextText: 'After you pay the deposit, you will see a confirmation page with your receipt. We will contact you shortly.',
    privacy: 'We only use your details to contact you about the retreat.',
    submitWithPay: 'Register & pay $${DUBAI_DEPOSIT_USD} deposit securely',
    contactLead: 'Questions:'
  },
  ar: {
    backLink: 'العودة إلى صفحة الريتريت',
    title: 'التسجيل | حين تستيقظ · SHE AWAKENS',
    lead1: 'عبّي بياناتكِ وادفعي عربون $${DUBAI_DEPOSIT_USD} عبر الموقع لتثبيت مكانكِ.',
    noteDuration: '3 أيام · ليلتان',
    priceShared: 'غرفة مشتركة — $1,990 للشخص',
    depositLine: 'العربون $${DUBAI_DEPOSIT_USD}',
    requiredNote: 'جميع الحقول المعلّمة مطلوبة.',
    secBasic: 'بياناتكِ',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف (واتساب)',
    phoneHint: 'مع رمز الدولة، مثل +972 أو +971',
    email: 'البريد الإلكتروني (اختياري)',
    city: 'المدينة / مكان الإقامة',
    note: 'ملاحظة (اختياري)',
    nextTitle: 'ماذا بعد؟',
    nextText: 'بعد دفع العربون ستنتقلين إلى صفحة تأكيد مع إيصال. سنتواصل معكِ قريباً لإتمام التفاصيل.',
    privacy: 'نستخدم بياناتكِ فقط للتواصل بخصوص الريتريت.',
    submitWithPay: 'سجّلي وادفعي عربون $${DUBAI_DEPOSIT_USD} بأمان',
    contactLead: 'للاستفسار:'
  }
};
(function(){
  function applyRegI18n(lang) {
    var dict = window.DUBAI_REG_I18N && window.DUBAI_REG_I18N[lang];
    if (!dict) return;
    document.querySelectorAll('[data-t]').forEach(function(el) {
      var key = el.getAttribute('data-t');
      if (dict[key]) el.textContent = dict[key];
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-lang-set]').forEach(function(btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang-set') === lang);
    });
  }
  document.addEventListener('DOMContentLoaded', function() {
    var lang = localStorage.getItem('nawal-lang') || 'ar';
    applyRegI18n(lang === 'en' ? 'en' : 'ar');
    document.querySelectorAll('[data-lang-set]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var next = btn.getAttribute('data-lang-set');
        try { localStorage.setItem('nawal-lang', next); } catch (e) {}
        applyRegI18n(next);
      });
    });
  });
})();
`;

export default function DubaiRegisterPage() {
  if (!DUBAI_PUBLIC_ENABLED) notFound();

  return (
    <LegacyPage
      lang="ar"
      dir="rtl"
      bodyClassName=""
      styles={[
        '/css/wadi-rum-registration.css',
        '/legacy/css/hyp-pay-methods.css',
        '/legacy/css/register-modal-shell.css',
        '/css/hyp-pay-loading.css',
      ]}
      currentNav="retreats"
      scripts={[
        { src: '/legacy/js/retreat-request-submit.js' },
        { src: '/legacy/js/hyp-pay-method-picker.js' },
        { src: '/legacy/js/dubai-deposit-pay.js' },
        { src: '/legacy/js/dubai-registration.js' },
      ]}
      inlineScripts={[I18N_SNIPPET]}
      html={html}
    />
  );
}