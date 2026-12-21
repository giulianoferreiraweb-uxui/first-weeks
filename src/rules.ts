// Registering an address in Germany (Anmeldung), as the rules stand in December 2026.

export type Citizenship = 'de' | 'eu' | 'other';
export type Slot = { date: string; place: string };
export type Person = {
  name: string;
  address: string;
  age: number;
  citizenship: Citizenship;
  bundId: boolean;
  fromAbroad: boolean;
  moveIn: string;
  landlord: 'asked' | 'received';
  form: boolean;
  appointment: Slot | null;
  bookedOn: string | null;
  registered: boolean;
};
export type StepId = 'landlord' | 'form' | 'online' | 'appointment' | 'registered';
export type Step = { id: StepId; done: boolean };

export const toDate = (date: string | Date): Date => (typeof date === 'string' && date.length === 10 ? new Date(`${date}T12:00`) : new Date(date));
const DAY = 24 * 60 * 60 * 1000;
const addDays = (date: string | Date, days: number) => new Date(toDate(date).getTime() + days * DAY);

// The registration is due within two weeks of moving in.
export const deadline = (moveIn: string): Date => addDays(moveIn, 14);
export const daysLeft = (moveIn: string, today: string): number =>
  Math.round((deadline(moveIn).getTime() - toDate(today).getTime()) / DAY);

// Online registration (Berlin): an adult with German or EU citizenship, moving within Germany,
// with an ID card that has the online function and a BundID account. Arriving from abroad means going in person.
export function path({ age, citizenship, bundId, fromAbroad }: Pick<Person, 'age' | 'citizenship' | 'bundId' | 'fromAbroad'>): 'online' | 'inPerson' {
  if (age < 18) return 'inPerson';
  if (citizenship === 'other') return 'inPerson';
  if (fromAbroad) return 'inPerson';
  return bundId ? 'online' : 'inPerson';
}

// The steps, in order, with what is still open.
export function steps(person: Person): Step[] {
  const online = path(person) === 'online';
  return [
    { id: 'landlord', done: person.landlord === 'received' },
    { id: 'form', done: person.form },
    online
      ? { id: 'online', done: person.registered }
      : { id: 'appointment', done: Boolean(person.appointment) },
    { id: 'registered', done: person.registered }
  ];
}

// An appointment booked in time counts, even if the visit is after the deadline (Berlin).
export function onTime(person: Person, today: string): boolean {
  if (person.registered) return true;
  if (person.appointment && person.bookedOn) return toDate(person.bookedOn) <= deadline(person.moveIn);
  return daysLeft(person.moveIn, today) >= 0;
}

// The tax ID comes by post. If it has not arrived three months after registering, ask for it.
export const taxIdCheck = (registeredOn: string): Date => addMonths(registeredOn, 3);

// 30 November + 3 months is the end of February, not 2 March. Date.setMonth alone would roll over.
export function addMonths(date: string | Date, months: number): Date {
  const start = toDate(date);
  const end = new Date(start);
  end.setDate(1);
  end.setMonth(end.getMonth() + months);
  const last = new Date(end.getFullYear(), end.getMonth() + 1, 0).getDate();
  end.setDate(Math.min(start.getDate(), last));
  return end;
}
