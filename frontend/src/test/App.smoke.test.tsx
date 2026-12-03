import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders the token preview heading in dev mode', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'PCShop — Token Preview' }),
    ).toBeInTheDocument();
  });

  it('renders theme switcher with all three themes (capitalized labels)', () => {
    render(<App />);
    expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Professional' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Premium' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Gaming' })).toBeInTheDocument();
  });
});