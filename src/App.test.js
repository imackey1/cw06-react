import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from './App';

afterEach(cleanup);

const names = () => screen.queryAllByRole('listitem')
  .filter(li => li.parentElement.className === 'produce-list')
  .map(li => li.textContent);

test('counter increments', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Increment'));
  expect(screen.getByText('Count: 1')).toBeTruthy();
});

test('search and type filter combine with AND', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Search by name'), { target: { value: 'APP' } });
  fireEvent.click(screen.getByText('Fruit'));
  expect(names()).toEqual(['Apple', 'Pineapple']);
  fireEvent.click(screen.getByText('Vegetables'));
  expect(names()).toEqual([]);
  expect(screen.getByText('No produce matches your filters.')).toBeTruthy();
});
