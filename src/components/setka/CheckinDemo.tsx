"use client";

import { memo } from "react";
import { setkaCheckin as copy, setkaPreview, setkaRegistration as registration } from "@/lib/content";
import DemoPlayer from "./DemoPlayer";
import RegistrationButton from "./RegistrationButton";
import { Consents, RegistrationFields } from "./RegistrationScreens";
import styles from "./RegistrationDemo.module.css";

const foundAt = 4450;
const walkInAt = 9000;
const formAt = 13450;
const detailsAt = 15500;
const addedAt = 22200;
const timeline: [number, keyof typeof copy.captions][] = [
  [0, "phone"], [3600, "lookup"], [foundAt, "found"], [8050, "next"],
  [walkInAt, "newPhone"], [12600, "search"], [formAt, "missing"],
  [detailsAt, "details"], [21350, "sending"], [addedAt, "added"],
];
const chapters = [
  { label: copy.registered, start: 0 },
  { label: copy.walkIn, start: walkInAt },
];
const clicks = timeline
  .filter(([, stage]) => ["lookup", "next", "search", "sending"].includes(stage))
  .map(([at]) => at);

function typed(value: string, elapsed: number, start: number, duration: number) {
  const progress = Math.max(0, (elapsed - start) / duration);
  return { text: value.slice(0, Math.ceil(value.length * progress)), active: progress > 0 && progress < 1 };
}

function CheckinForm({ time, checking, sending, clickTime }: {
  time: number;
  checking: boolean;
  sending: boolean;
  clickTime: number | null;
}) {
  const walkIn = time >= walkInAt;
  const guest = walkIn ? copy.guest : registration.guest;
  const phone = typed(guest.phone, walkIn ? time - walkInAt : time, 600, 1700);
  const done = walkIn ? time >= addedAt : time >= foundAt;
  const showForm = time >= formAt && !done;
  const elapsed = time - detailsAt;

  return (
    <div className={styles.site}>
      <div className={styles.heading}>
        <span className={styles.logo} aria-hidden="true" />
        <span>{copy.heading}</span>
      </div>
      <div className={styles.steps}>
        <div className={styles.form} aria-hidden={done || showForm}>
          <p>{copy.hint}</p>
          <input className={styles.field} readOnly tabIndex={-1}
            placeholder={setkaPreview.fields[2]} aria-label={setkaPreview.fields[2]}
            value={phone.text} data-active={phone.active} />
          <RegistrationButton action={checking ? copy.checking : copy.confirm}
            clickTime={done || showForm ? null : clickTime} />
        </div>
        <div className={styles.form} aria-hidden={!showForm}>
          <div>
            <p className={styles.subtitle}>{copy.notFound}</p>
            <p>{copy.prompt}</p>
          </div>
          <RegistrationFields onsite getState={({ key, start, end }) => {
            if (key === "phone") return { text: copy.guest.phone };
            // The phone is carried over from the lookup, so skip its typing interval.
            const offset = key === "email" || key === "city" ? 1100 : 0;
            return typed(copy.guest[key], elapsed, start - offset, end - start);
          }} />
          <Consents count={elapsed < 3600 ? 0 : elapsed < 4250 ? 1 : 2} />
          <RegistrationButton sending={sending} clickTime={showForm ? clickTime : null} />
        </div>
        <div className={styles.form} aria-hidden={!done}>
          <p className={styles.confirmed}>{copy.success}</p>
          <p className={styles.subtitle}>{copy.welcome}</p>
          <RegistrationButton action={copy.restart} clickTime={done ? clickTime : null} />
        </div>
      </div>
    </div>
  );
}

const online = [registration.guest, ...registration.guests];
const Attendance = memo(function Attendance({ found, added }: { found: boolean; added: boolean }) {
  const rows = added ? [copy.guest, ...online] : online;
  return (
    <div className={styles.admin}>
      <div className={styles.heading}>
        <h4 className="display t-h3">{registration.table}</h4>
        <span>{rows.length} {registration.count}</span>
        <span className={styles.download}>{registration.download}</span>
      </div>
      <p className={styles.totals}>
        <span>{copy.arrived} <strong>{Number(found) + Number(added)}</strong></span>
        <span>{copy.onsiteCount} <strong>{Number(added)}</strong></span>
      </p>
      <table className={styles.attendance} aria-label={registration.table}>
        <thead>
          <tr>
            <th scope="col">{registration.columns[0]}</th>
            <th scope="col">{copy.source}</th>
            <th scope="col">{copy.arrival}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => {
            const onsite = row === copy.guest;
            const updated = row === registration.guest && found;
            return (
              <tr key={row.phone} data-new={onsite} data-updated={updated && !added}>
                <td>{row.name}<span>{row.phone}</span></td>
                <td>{onsite ? copy.onsite : copy.website}</td>
                <td>{onsite ? copy.secondArrival : updated ? copy.firstArrival : null}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

export default function CheckinDemo() {
  return (
    <DemoPlayer id="checkin" copy={copy} timeline={timeline} clicks={clicks} stillAt={addedAt} chapters={chapters}>
      {({ time, stage, clickTime }) => (
        <>
          <CheckinForm time={time} checking={stage === "lookup" || stage === "search"}
            sending={stage === "sending"} clickTime={clickTime} />
          <Attendance found={time >= foundAt} added={time >= addedAt} />
        </>
      )}
    </DemoPlayer>
  );
}
