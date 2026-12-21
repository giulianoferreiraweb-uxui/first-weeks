import { useState } from 'react';
import { daysLeft, deadline, onTime, path, steps, taxIdCheck, toDate, type Person, type Slot, type StepId } from './rules';
import { letter, words, type Lang } from './words';

// A fictional newcomer. Today is 21 December 2026.
const TODAY = '2026-12-21';
const first: Person = {
  name: 'Ana Souza', address: 'Weserstraße 12, 12047 Berlin',
  age: 31, citizenship: 'other', bundId: false, fromAbroad: true, moveIn: '2026-12-15',
  landlord: 'asked', form: false, appointment: null, bookedOn: null, registered: false
};
const SLOTS: Slot[] = [
  { date: '2026-12-23T09:40', place: 'Bürgeramt Rathaus Neukölln' },
  { date: '2026-12-29T11:20', place: 'Bürgeramt Kreuzberg' },
  { date: '2027-01-05T08:00', place: 'Bürgeramt Pankow' }
];

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [p, setP] = useState(first);
  const [open, setOpen] = useState<StepId | null>('landlord');
  const [showLetter, setShowLetter] = useState(false);
  const [copied, setCopied] = useState<'no' | 'yes' | 'failed'>('no');

  const w = words[lang];
  const locale = lang === 'de' ? 'de-DE' : 'en-GB';
  const day = (date: string | Date, extra?: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', ...extra }).format(toDate(date));
  const set = (change: Partial<Person>) => setP({ ...p, ...change });

  const left = daysLeft(p.moveIn, TODAY);
  const online = path(p) === 'online';
  const list = steps(p);
  const next = list.find(step => !step.done)?.id;
  const text = letter(p.name, p.address, new Intl.DateTimeFormat('de-DE').format(toDate(p.moveIn)));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('yes');
    } catch {
      // No clipboard (old browser, no permission): say so, the text is still there to select.
      setCopied('failed');
    }
  };

  return (
    <main className="first-app" lang={lang}>
      <header className="top">
        <div>
          <h1>{w.title}</h1>
          <p>{w.sub}</p>
        </div>
        <div className="lang" role="group" aria-label="Language">
          {(['de', 'en'] as const).map(code => (
            <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>
          ))}
        </div>
      </header>

      <section className={`clock ${p.appointment && onTime(p, TODAY) ? 'safe' : left < 0 ? 'late' : ''}`}>
        {p.registered ? <strong>{w.done}</strong> : p.appointment && onTime(p, TODAY) ? (
          <strong>{w.safe}</strong>
        ) : (
          <>
            <strong>{w.days(left)}</strong>
            <p>{left < 0 ? w.late : w.by(day(deadline(p.moveIn)))}</p>
          </>
        )}
      </section>

      <section className="me">
        <label>{w.movedIn}
          <input type="date" value={p.moveIn} max={TODAY} onChange={event => event.target.value && set({ moveIn: event.target.value })} />
        </label>
        <fieldset>
          <legend>{w.citizenship}</legend>
          {(['de', 'eu', 'other'] as const).map(code => (
            <label key={code} className="pill">
              <input type="radio" name="cit" checked={p.citizenship === code} onChange={() => set({ citizenship: code })} />
              {w.cit[code]}
            </label>
          ))}
        </fieldset>
        {p.citizenship !== 'other' && (
          <>
            <label className="check"><input type="checkbox" checked={p.fromAbroad} onChange={event => set({ fromAbroad: event.target.checked })} />{w.fromAbroad}</label>
            <label className="check"><input type="checkbox" checked={p.bundId} onChange={event => set({ bundId: event.target.checked })} />{w.bundId}</label>
          </>
        )}
        <div className="path">
          <b>{online ? w.pathOnline : w.pathIn}</b>
          <p>{online ? w.whyOnline : w.whyIn}</p>
        </div>
      </section>

      <ol className="steps">
        {list.map((step, i) => {
          const [name, about] = w.steps[step.id];
          const isOpen = open === step.id;
          return (
            <li key={step.id} className={`${step.done ? 'done' : ''} ${next === step.id ? 'next' : ''}`}>
              <button className="head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : step.id)}>
                <span className="num">{step.done ? '✓' : i + 1}</span>
                <span className="name">{name}</span>
                {step.id === 'landlord' && !step.done && <span className="state">{w.asked}</span>}
              </button>
              {isOpen && (
                <div className="body">
                  <p>{about}</p>

                  {step.id === 'landlord' && !step.done && (
                    <>
                      <button className="link" onClick={() => setShowLetter(!showLetter)}>{showLetter ? w.hideMessage : w.showMessage}</button>
                      {showLetter && (
                        <div className="letter">
                          <p className="note">{w.messageNote}</p>
                          <pre lang="de">{text}</pre>
                          <button onClick={copy}>{copied === 'yes' ? w.copied : w.copy}</button>
                          {copied === 'failed' && <p className="note" role="status">{w.copyFailed}</p>}
                        </div>
                      )}
                      <button className="main" onClick={() => { set({ landlord: 'received' }); setOpen('form'); }}>{w.markReceived}</button>
                    </>
                  )}

                  {step.id === 'form' && !step.done && (
                    <button className="main" onClick={() => { set({ form: true }); setOpen(online ? 'online' : 'appointment'); }}>{w.filled}</button>
                  )}

                  {step.id === 'appointment' && (p.appointment ? (
                    <p className="ok">{w.booked(day(p.appointment.date, { hour: '2-digit', minute: '2-digit' }), p.appointment.place)}</p>
                  ) : (
                    <>
                      <h2>{w.slots}</h2>
                      <ul className="slots">
                        {SLOTS.map(slot => (
                          <li key={slot.date}>
                            <span><b>{day(slot.date, { hour: '2-digit', minute: '2-digit' })}</b><br />{slot.place}</span>
                            <button onClick={() => { set({ appointment: slot, bookedOn: TODAY }); setOpen('registered'); }}>{w.book}</button>
                          </li>
                        ))}
                      </ul>
                    </>
                  ))}

                  {step.id === 'online' && !step.done && (
                    <button className="main" onClick={() => set({ registered: true })}>{w.gotIt}</button>
                  )}

                  {step.id === 'registered' && !online && (
                    <>
                      <h2>{w.bring}</h2>
                      <ul className="bring">{w.bringList.map(item => <li key={item}>{item}</li>)}</ul>
                      {!step.done && p.appointment && <button className="main" onClick={() => set({ registered: true })}>{w.gotIt}</button>}
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {p.registered && (
        <section className="after">
          <h2>{w.after}</h2>
          <p>{w.taxId(day(taxIdCheck(p.appointment ? p.appointment.date.slice(0, 10) : TODAY), { weekday: undefined, year: 'numeric' }))}</p>
        </section>
      )}
    </main>
  );
}
