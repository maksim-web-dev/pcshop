import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders the token preview heading', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: 'PCShop — Token Preview' }),
    ).toBeInTheDocument();
  });

  it('renders theme switcher with all three themes', () => {
    render(<App />);
    expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'professional' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'premium' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'gaming' })).toBeInTheDocument();
  });
});