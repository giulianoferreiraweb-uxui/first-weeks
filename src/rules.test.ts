import { expect, test } from 'vitest';
import { daysLeft, onTime, path, steps, taxIdCheck, type Person } from './rules';

const ana: Person = { name: 'Ana', address: 'Weserstraße 12', age: 31, citizenship: 'other', bundId: false, fromAbroad: false, moveIn: '2026-12-15', landlord: 'asked', form: false, appointment: null, bookedOn: null, registered: false };

test('two weeks from moving in', () => {
  expect(daysLeft('2026-12-15', '2026-12-21')).toBe(8);
});

test('from outside the EU, registration is in person', () => {
  expect(path(ana)).toBe('inPerson');
  expect(path({ ...ana, bundId: true })).toBe('inPerson');
});

test('an EU citizen with a BundID can register online', () => {
  expect(path({ ...ana, citizenship: 'eu', bundId: true })).toBe('online');
  expect(path({ ...ana, citizenship: 'eu', bundId: false })).toBe('inPerson');
  expect(path({ ...ana, citizenship: 'de', bundId: true, age: 17 })).toBe('inPerson');
});

test('arriving from abroad means going in person, even with a German ID', () => {
  expect(path({ ...ana, citizenship: 'de', bundId: true, fromAbroad: true })).toBe('inPerson');
});

test('the tax ID check after 30 November falls on the last day of February', () => {
  expect(taxIdCheck('2026-11-30').toDateString()).toBe(new Date(2027, 1, 28).toDateString());
});

test('the in person path has an appointment step', () => {
  expect(steps(ana).map(step => step.id)).toEqual(['landlord', 'form', 'appointment', 'registered']);
  expect(steps({ ...ana, citizenship: 'eu', bundId: true }).map(step => step.id)).toContain('online');
});

test('an appointment booked in time is on time, even for a later visit', () => {
  const booked = { ...ana, appointment: { date: '2027-01-05T08:00', place: 'Bürgeramt Pankow' }, bookedOn: '2026-12-21' };
  expect(onTime(booked, '2027-01-04')).toBe(true);
});

test('without an appointment, the deadline passes', () => {
  expect(onTime(ana, '2026-12-30')).toBe(false);
});

test('the tax ID should arrive within three months', () => {
  expect(taxIdCheck('2027-01-05').toISOString().slice(0, 10)).toBe('2027-04-05');
});
