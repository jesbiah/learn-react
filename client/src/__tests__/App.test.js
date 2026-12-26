import {render, screen} from '@testing-library/react';

import Square from '../App.js';

render(Square);
test(expect(screen.getByText('X')).toBeInTheDocument());