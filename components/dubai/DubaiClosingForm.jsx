'use client';

import { useEffect } from 'react';
import { DUBAI_CONTENT as c } from '@/lib/dubai/content';
import { DUBAI_DEPOSIT_USD } from '@/lib/commerce/constants';
import { DepositCopy, PhoneHintCopy } from '@/components/dubai/dubaiClosingBidi';

const FORM_STYLES = [
  '/css/wadi-rum-registration.css',
  '/legacy/css/hyp-pay-methods.css',
  '/css/hyp-pay-loading.css',
  '/css/dubai-closing-register.css',
];

const FORM_SCRIPTS = [
  '/legacy/js/retreat-request-submit.js',
  '/legacy/js/hyp-pay-method-picker.js',
  '/legacy/js/dubai-deposit-pay.js',
  '/legacy/js/dubai-registration.js',
];

function linkStylesheet(href) {
  const id = `dx-reg-css-${href.replace(/\W/g, '_')}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-dx-reg-src="${src}"]`);
    if (existing) {
      if (existing.getAttribute('data-loaded') === '1') resolve();
      else existing.addEventListener('load', () => resolve(), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.setAttribute('data-dx-reg-src', src);
    script.addEventListener('load', () => {
      script.setAttribute('data-loaded', '1');
      resolve();
    });
    script.addEventListener('error', () => reject(new Error(src)));
    document.body.appendChild(script);
  });
}

function FieldError({ id }) {
  return <p className="field-error dx-closing__field-error" id={`err-${id}`} aria-live="polite" hidden />;
}

function RequiredLabel({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor}>
      {children}
      {required ? (
        <span className="dx-closing__req" aria-hidden="true">
          {' '}
          *
        </span>
      ) : null}
    </label>
  );
}

export default function DubaiClosingForm() {
  const r = c.closing.register;
  const a11y = c.a11y;

  useEffect(() => {
    FORM_STYLES.forEach(linkStylesheet);
    let cancelled = false;
    (async () => {
      for (const src of FORM_SCRIPTS) {
        if (cancelled) return;
        await loadScript(src);
      }
      if (!cancelled && typeof window.initDubaiRegistration === 'function') {
        window.initDubaiRegistration();
      }
    })().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const form = document.getElementById('dubaiRegisterForm');
    const btn = form?.querySelector('[data-submit]');
    if (!btn) return undefined;
    const syncBusy = () => {
      const busy = btn.hasAttribute('data-dubai-sending') || btn.disabled;
      btn.setAttribute('aria-busy', busy ? 'true' : 'false');
    };
    syncBusy();
    const obs = new MutationObserver(syncBusy);
    obs.observe(btn, { attributes: true, attributeFilter: ['data-dubai-sending', 'disabled'] });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="dx-closing__form-col dx-closing-reveal">
      <aside className="dx-closing__register wadi-reg" aria-label={a11y.closingRegister}>
        <div className="dx-closing__form-card">
          <header className="dx-closing__form-header">
            <h3 className="dx-closing__form-title" id="dx-closing-reg-head">
              {r.formTitle}
            </h3>
            <p className="dx-closing__deposit-pill">
              <DepositCopy text={r.depositBadge} />
            </p>
          </header>

          <p className="dx-closing__form-lead">
            <DepositCopy text={r.lead} />
          </p>

          <form
            id="dubaiRegisterForm"
            className="dx-closing__register-form"
            data-ny-thanks="off"
            noValidate
            data-dubai-deposit-usd={String(DUBAI_DEPOSIT_USD)}
            data-dubai-item-id="dubai"
            aria-labelledby="dx-closing-reg-head"
          >
            <input type="hidden" name="roomId" value="shared" />

            <p className="dx-closing__required-note">
              <span className="dx-closing__req" aria-hidden="true">
                *
              </span>{' '}
              {r.requiredNote}
            </p>

            <div className="reg-hp" aria-hidden="true">
              <label htmlFor="regWebsite">Website</label>
              <input id="regWebsite" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <h4 className="dx-closing__fields-title" id="dxClosingStepBasic">
              <span className="dx-closing__fields-title-mark" aria-hidden="true" />
              {r.secBasic}
            </h4>

            <fieldset className="dx-closing__fields reg-step" aria-labelledby="dxClosingStepBasic">
              <div className="dx-closing__fields-grid grid two">
                <div className="field">
                  <RequiredLabel htmlFor="fullName" required>
                    {r.fullName}
                  </RequiredLabel>
                  <input
                    id="fullName"
                    name={r.fieldNames.fullName}
                    type="text"
                    autoComplete="name"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    required
                    aria-describedby="err-fullName"
                  />
                  <FieldError id="fullName" />
                </div>
                <div className="field">
                  <RequiredLabel htmlFor="phone" required>
                    {r.phone}
                  </RequiredLabel>
                  <input
                    id="phone"
                    name={r.fieldNames.phone}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    className="dx-closing__input-ltr"
                    enterKeyHint="next"
                    required
                    aria-describedby="hint-phone err-phone"
                  />
                  <p className="field-hint dx-closing__field-hint" id="hint-phone">
                    <PhoneHintCopy text={r.phoneHint} />
                  </p>
                  <FieldError id="phone" />
                </div>
                <div className="field">
                  <RequiredLabel htmlFor="email">{r.email}</RequiredLabel>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    dir="ltr"
                    className="dx-closing__input-ltr"
                    enterKeyHint="next"
                  />
                </div>
                <div className="field">
                  <RequiredLabel htmlFor="city">{r.city}</RequiredLabel>
                  <input
                    id="city"
                    name={r.fieldNames.city}
                    type="text"
                    autoComplete="address-level2"
                    enterKeyHint="next"
                  />
                </div>
                <div className="field field--full">
                  <RequiredLabel htmlFor="note">{r.note}</RequiredLabel>
                  <textarea id="note" name="note" rows={3} />
                </div>
              </div>

              <div id="hypPayMethodsMount" className="hyp-pay-methods-mount" />
            </fieldset>

            <p className="reg-form-status dx-closing__form-status" id="regFormStatus" role="status" aria-live="polite" hidden />

            <div className="actions reg-nav dx-closing__submit-wrap">
              <button type="submit" className="reg-btn dx-closing__submit" data-submit>
                <DepositCopy text={r.submitWithPay} />
              </button>
            </div>
          </form>
        </div>
      </aside>
    </div>
  );
}