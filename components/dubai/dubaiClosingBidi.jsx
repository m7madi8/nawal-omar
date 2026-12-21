import { DUBAI_DEPOSIT_USD } from '@/lib/commerce/constants';

const MONEY_TOKEN = `$${DUBAI_DEPOSIT_USD}`;

/** Splits frozen copy on the deposit amount; wording unchanged. */
export function DepositCopy({ text }) {
  if (!text.includes(MONEY_TOKEN)) return text;
  const [before, after] = text.split(MONEY_TOKEN);
  return (
    <>
      {before}
      <bdi dir="ltr" className="dx-tabnums">
        {MONEY_TOKEN}
      </bdi>
      {after}
    </>
  );
}

/** Phone helper: frozen string with +972 / +971 in LTR isolates. */
export function PhoneHintCopy({ text }) {
  const parts = text.split(/(\+972|\+971)/);
  return parts.map((part, i) =>
    part === '+972' || part === '+971' ? (
      <bdi key={`${part}-${i}`} dir="ltr" className="dx-tabnums">
        {part}
      </bdi>
    ) : (
      <span key={`t-${i}`}>{part}</span>
    ),
  );
}