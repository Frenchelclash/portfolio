import { memo } from "react";
import RegistrationButton from "./RegistrationButton";
import { setkaFestival, setkaPreview, setkaRegistration as copy } from "@/lib/content";
import styles from "./RegistrationDemo.module.css";

const fields = [
  { key: "name", start: 350, end: 1080 },
  { key: "birthDate", start: 1200, end: 1780 },
  { key: "phone", start: 1900, end: 2830 },
  { key: "email", start: 2950, end: 3720 },
  { key: "city", start: 3800, end: 4370 },
] as const;

type FormProps = {
  stage: keyof typeof copy.captions;
  elapsed: number;
  clickTime: number | null;
};

// Each correction clears just its own error. Reconstruct it from the playhead
// so dragging the scrubber backwards restores the original invalid values.
function fieldState({ key, start, end }: typeof fields[number], { stage, elapsed }: FormProps) {
  const value = copy.guest[key];
  const draft = key === "name" || key === "city" ? value : copy.mistakes[key];
  if (stage === "filling") {
    const progress = Math.max(0, (elapsed - start) / (end - start));
    return { text: draft.slice(0, Math.ceil(draft.length * progress)), active: progress > 0 && progress < 1 };
  }
  if (key === "name" || key === "city") return { text: value };

  const pending = stage === "submit" || stage === "invalid"
    || (stage === "birthDate" && key !== "birthDate")
    || (stage === "phone" && key === "email");
  if (pending) return { text: draft, invalid: stage !== "submit" };
  if (stage !== key) return { text: value };

  const prefix = key === "birthDate" ? "" : draft;
  const typed = Math.max(0, Math.floor((elapsed - 550) / 85));
  const deleting = key === "birthDate" && elapsed > 160;
  const text = elapsed < 550
    ? draft.slice(0, deleting ? Math.max(0, Math.ceil((550 - elapsed) / 39)) : draft.length)
    : value.slice(0, prefix.length + typed);
  return { text, invalid: text !== value, active: text === value };
}

type FieldState = { text: string; active?: boolean; invalid?: boolean };

export function RegistrationFields({ getState, onsite = false }: {
  getState: (field: typeof fields[number]) => FieldState;
  onsite?: boolean;
}) {
  return (
    <div className={styles.fields}>
      {fields.map((field, i) => {
        const { text, active, invalid } = getState(field);
        const label = setkaPreview.fields[i];
        return (
          <input key={field.key} className={styles.field} readOnly tabIndex={-1}
            placeholder={label} aria-label={label} value={text}
            data-active={active} aria-invalid={invalid} />
        );
      })}
      {!onsite && <textarea className={styles.field} readOnly tabIndex={-1} rows={3}
        placeholder={setkaPreview.why + "\n" + setkaFestival.optional}
        aria-label={setkaPreview.why} />}
    </div>
  );
}

export function Consents({ count, invalid = false }: { count: number; invalid?: boolean }) {
  return (
    <div className={styles.consents}>
      {setkaPreview.agreements.map((label, i) => {
        const checked = i < count;
        return (
          <div className={styles.consent} key={label} data-invalid={i === 1 && invalid}>
            <span data-checked={checked}>
              <svg viewBox="0 0 7 5" aria-hidden="true">
                <path d="M6 0h1v1H6zM5 1h1v1H5zM0 2h1v1H0zM4 2h1v1H4zM1 3h1v1H1zM3 3h1v1H3zM2 4h1v1H2z" />
              </svg>
            </span>
            {label}
          </div>
        );
      })}
    </div>
  );
}

export function RegistrationForm(props: FormProps) {
  const { stage, elapsed } = props;
  const submitted = stage === "success" || stage === "duplicate";
  const typing = stage === "filling";
  const missingConsent = ["filling", "submit", "invalid", "birthDate", "phone", "email"].includes(stage)
    || (stage === "consent" && elapsed < 1150);
  const sending = stage === "sending";
  return (
    <div className={styles.site}>
      <div className={styles.heading}>
        <span className={styles.logo} aria-hidden="true" />
        <span>{copy.heading}</span>
      </div>
      <div className={styles.form} aria-hidden={submitted}>
        <RegistrationFields getState={field => fieldState(field, props)} />
        <Consents count={typing && elapsed < 4500 ? 0 : missingConsent ? 1 : 2}
          invalid={missingConsent && !typing && stage !== "submit"} />
        <RegistrationButton sending={sending} clickTime={props.clickTime} />
      </div>
      <div className={styles.message} aria-hidden={stage !== "success"}>
        <p>{copy.success}</p>
        <p className={styles.subtitle}>{copy.subtitle}</p>
        <p>{copy.socialNote}</p>
        <div className={styles.socials}>
          {copy.socials.map(({ icon, label }) => (
            <span key={icon} role="img" aria-label={label}
              style={{ backgroundImage: `url(/setka/first/${icon}.svg)` }} />
          ))}
        </div>
      </div>
      <div className={styles.message} aria-hidden={stage !== "duplicate"}>
        <p>{copy.duplicate}</p>
        <p>{copy.duplicateNote}</p>
        <div className={styles.submit}>{copy.retry}</div>
      </div>
    </div>
  );
}

export const Applications = memo(function Applications({ registered }: { registered: boolean }) {
  const rows = registered ? [copy.guest, ...copy.guests] : copy.guests;
  return (
    <div className={styles.admin}>
      <div className={styles.heading}>
        <h4 className="display t-h3">{copy.table}</h4>
        <span>{rows.length} {copy.count}</span>
        <span className={styles.download}>{copy.download}</span>
      </div>
      <table aria-label={copy.table}>
        <thead>
          <tr>{copy.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.phone} data-new={row.phone === copy.guest.phone}>
              <td>{row.name}<span className={styles.mobileCity}>{row.city}</span></td>
              <td>{row.phone}</td>
              <td>{row.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
