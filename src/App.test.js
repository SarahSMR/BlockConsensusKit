// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
