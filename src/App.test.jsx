import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('App', () => {
  it('renders the starter tasks and task count', () => {
    render(<App />);

    expect(screen.getByText(/React Testing Internship Demo/i)).toBeInTheDocument();
    expect(screen.getByText(/Tasks remaining:/i)).toBeInTheDocument();
    expect(screen.getByText(/1/i)).toBeInTheDocument();
  });

  it('adds a new task and updates remaining count', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText(/new task/i);
    await user.type(input, 'Learn Playwright');
    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(screen.getByText('Learn Playwright')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('toggles a task and removes it', async () => {
    const user = userEvent.setup();
    render(<App />);

    const reviewTask = screen.getByText(/review react testing notes/i).closest('li');

    await user.click(screen.getByRole('checkbox', { name: /toggle review react testing notes/i }));
    expect(screen.getByText(/0/i)).toBeInTheDocument();

    await user.click(within(reviewTask).getByRole('button', { name: /remove/i }));
    expect(screen.queryByText(/review react testing notes/i)).not.toBeInTheDocument();
  });
});
