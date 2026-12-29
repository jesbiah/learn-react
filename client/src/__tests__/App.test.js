import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';

import Board, { Square } from '../App.js';

// render(<Square />);
// test('Test X in square', () => expect(screen.getAllByText('X').length).toBeGreaterThan(0));
// test('Test 9 squares', () => expect(screen.getAllByRole('button').length).toBe(9));
test('Test square rendering', () => {
    render(<Square value="X" />);
    expect(screen.getAllByText('X').length).toBeGreaterThan(0);
})

// Test board created
test('Test board present', () => {
    render(<Board />);
    expect(screen.getAllByRole('button').length).toBe(9);
})