import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBookingDate, getBookingOutcome } from '../src/booking.ts';
import { initialBooking } from '../src/data/bookingOptions.ts';

test('The prototype unavailable slot produces the error outcome', () => {
  assert.equal(getBookingOutcome(initialBooking), 'unavailable');
});

test('Selecting a different time leads to confirmation and preserves exam and workplace', () => {
  const retry = { ...initialBooking, time: '11:50' };
  assert.equal(getBookingOutcome(retry), 'confirmed');
  assert.equal(retry.exam, initialBooking.exam);
  assert.equal(retry.workplace, initialBooking.workplace);
  assert.equal(initialBooking.time, '09:30');
});

test('The same time on another day is available', () => {
  assert.equal(getBookingOutcome({ ...initialBooking, date: '2026-11-05' }), 'confirmed');
});

test('Dates shown in booking screens retain the selected calendar day', () => {
  const result = formatBookingDate('2026-11-04');
  assert.match(result, /4\./);
  assert.match(result, /novembra/);
  assert.match(result, /2026/);
});
