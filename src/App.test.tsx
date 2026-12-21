// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { App } from './App';
import { axeViolations } from './axe';

test('shows the days left from the move-in date', () => {
  render(<App />);
  expect(screen.getByText('8 days to register')).toBeInTheDocument();
});

test('from outside the EU the path is in person, and it explains why', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByText('In person, at a Bürgeramt')).toBeInTheDocument();
  await user.click(screen.getByLabelText('Other EU country'));
  await user.click(screen.getByLabelText(/I have a BundID account/));
  // Still in person: she arrived from abroad.
  expect(screen.getByText('In person, at a Bürgeramt')).toBeInTheDocument();
  await user.click(screen.getByLabelText('I moved here from abroad'));
  expect(screen.getByText('Online, with your BundID')).toBeInTheDocument();
});

test('the whole path: landlord, form, appointment, registered', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Message for your landlord' }));
  expect(screen.getByText(/Wohnungsgeberbestätigung nach § 19/)).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'I have it' }));
  await user.click(screen.getByRole('button', { name: 'I filled it in' }));
  await user.click(screen.getAllByRole('button', { name: 'Book' })[0]);
  expect(screen.getByText('Appointment booked in time. You are fine.')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'I am registered' }));
  expect(screen.getByText(/Your tax ID \(Steuer-ID\) comes by post/)).toBeInTheDocument();
});

test('switches to German', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'DE' }));
  expect(screen.getByText('Noch 8 Tage für die Anmeldung')).toBeInTheDocument();
});

test('no accessibility violations', async () => {
  const user = userEvent.setup();
  const { container } = render(<App />);
  expect(await axeViolations(container)).toEqual([]);
  await user.click(screen.getByRole('button', { name: 'Message for your landlord' }));
  expect(await axeViolations(container)).toEqual([]);
});

test('when copying fails, it says so instead of showing "Copied"', async () => {
  const user = userEvent.setup();
  render(<App />);
  Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) }, configurable: true });
  await user.click(screen.getByRole('button', { name: /message/i }));
  await user.click(screen.getByRole('button', { name: 'Copy' }));
  expect(screen.getByRole('status')).toHaveTextContent('Copying did not work here');
  expect(screen.queryByRole('button', { name: 'Copied' })).not.toBeInTheDocument();
});
