// Registering an address in Germany (Anmeldung), as the rules stand in December 2026.

export type Citizenship = 'de' | 'eu' | 'other';
export type Slot = { date: string; place: string };
export type Person = {
  name: string;
  address: string;
  age: number;
  citizenship: Citizenship;
  bundId: boolean;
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

// Online registration needs an adult with German or EU citizenship and a BundID account.
export function path({ age, citizenship, bundId }: Pick<Person, 'age' | 'citizenship' | 'bundId'>): 'online' | 'inPerson' {
  if (age < 18) return 'inPerson';
  if (citizenship === 'other') return 'inPerson';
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
export function taxIdCheck(registeredOn: string): Date {
  const end = toDate(registeredOn);
  end.setMonth(end.getMonth() + 3);
  return end;
}
