import '@testing-library/jest-dom';

import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event'

import Board, { Square } from '../App.js';

const NUMBER_OF_SQUARES_IN_BOARD = 9;

// render(<Square />);
// test('Test X in square', () => expect(screen.getAllByText('X').length).toBeGreaterThan(0));
// test('Test 9 squares', () => expect(screen.getAllByRole('button').length).toBe(9));
// test('Test square rendering prop', () => {
//     render(<Square value="X" />);
//     expect(screen.getAllByText('X').length).toBeGreaterThan(0);
// });

// Test board created
test('Test board present', () => {
    render(<Board />);
    expect(screen.getAllByRole('button').length).toBe(NUMBER_OF_SQUARES_IN_BOARD);
});

// test('Test board with consecutive numbered squares', () => {
//     render(<Board />);
//     let squares = screen.getAllByRole('button');
//     for (let i = 0; i < NUMBER_OF_SQUARES_IN_BOARD; i++)
//     {
//         expect(squares[i].innerHTML).toContain((i + 1).toString());
//     }
// });

test('Test square renders \'X\' when clicked', async () => {
    const user = userEvent.setup();
    render(<Board />);
    let square = document.querySelector('button');
    await user.click(square);
    expect(square.innerHTML).toContain('X'); 
})