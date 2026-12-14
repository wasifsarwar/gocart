import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from './App';

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

test('renders GoCart app', () => {
  render(<App />);
  // Look for the brand name in the navbar or home page
  const brandElements = screen.getAllByText(/GoCart/i);
  expect(brandElements.length).toBeGreaterThan(0);
});

test('navigates from the storefront to the login form', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('link', { name: 'Login' }));
  expect(await screen.findByRole('heading', { name: 'Login' })).toBeInTheDocument();
  expect(screen.getByLabelText('Email')).toBeInTheDocument();
});

test('loads the catalog from the configured API on a direct visit', async () => {
  window.history.replaceState(null, '', '/products');
  const request = vi.fn().mockResolvedValue(new Response(JSON.stringify([{
    product_id: 'sample', name: 'Example backpack', price: 25,
    category: 'Travel', description: 'A sample bag'
  }])));
  vi.stubGlobal('fetch', request);
  render(<App />);
  expect(await screen.findByText('Example backpack')).toBeInTheDocument();
  const api = process.env.REACT_APP_API_URL || 'http://localhost:8080';
  expect(request).toHaveBeenCalledWith(`${api}/products`);
});
