import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';

describe('OrbitOps dashboard', () => {
  it('renders the dashboard heading and key sections', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /good morning/i })
    ).toBeInTheDocument();

    expect(screen.getByText('Weekly progress')).toBeInTheDocument();
    expect(screen.getByText('Recent activity')).toBeInTheDocument();
  });

  it('filters tasks by completion status', async () => {
    const user = userEvent.setup();

    render(<App />);

    const taskPanel = document.querySelector('.tasks-panel');

    const completedButton = within(taskPanel).getByRole('button', {
      name: 'Completed',
    });

    await user.click(completedButton);

    expect(
      within(taskPanel).getByText('Update deployment checklist')
    ).toBeInTheDocument();

    expect(
      within(taskPanel).queryByText('Review the new landing page')
    ).not.toBeInTheDocument();
  });

  it('allows a task to be marked complete', async () => {
    const user = userEvent.setup();

    render(<App />);

    const taskPanel = document.querySelector('.tasks-panel');

    const taskTitle = within(taskPanel).getByText(
      'Review the new landing page'
    );

    const task = taskTitle.closest('.task-row');

    const completeButton = within(task).getByRole('button', {
      name: /complete review the new landing page/i,
    });

    await user.click(completeButton);

    expect(
      within(task).getByRole('button', {
        name: /mark incomplete review the new landing page/i,
      })
    ).toBeInTheDocument();
  });
});
