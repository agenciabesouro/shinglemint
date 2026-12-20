// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders shinglemint title', () => {
    render(<App />);
    const titleElement = screen.getByText(/shinglemint/i);
    expect(titleElement).toBeInTheDocument();
});
