import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the manga portfolio and its primary navigation', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/DOMINGO/i);
  expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /built projects/i })).toBeInTheDocument();
});

test('renders a plain background with no decorative background layer', () => {
  const { container } = render(<App />);

  expect(container.querySelector('.manga-background')).not.toBeInTheDocument();
  expect(container.querySelector('.anime-background')).not.toBeInTheDocument();
  expect(container.querySelector('.manga-site')).toBeInTheDocument();
  expect(container.querySelector('.manga-ink-splash')).toBeInTheDocument();
  expect(container.querySelector('.manga-brush-stroke')).toBeInTheDocument();
});

test('renders the reversible keycap build sequence', () => {
  const { container } = render(<App />);

  expect(screen.getByRole('heading', { name: '01 / SPECIALIZATIONS' })).toBeInTheDocument();
  expect(screen.queryByText(/SPECIALIZED IN.*WEB DEVELOPMENT.*DATABASE/i)).not.toBeInTheDocument();
  expect(container.querySelector('[data-scroll-driven="true"]')).toBeInTheDocument();
  expect(container.querySelectorAll('[data-keycap-word]')).toHaveLength(5);
  expect(container.querySelectorAll('[data-keycap]')).toHaveLength(57);
});

test('shows the supplied HRIS, Shopping List, and Game Development projects', () => {
  const { container } = render(<App />);

  expect(screen.getAllByText('HRIS Management System').length).toBeGreaterThan(0);
  expect(screen.getByText('Shopping List Application')).toBeInTheDocument();
  expect(screen.getByText('Game Development Project')).toBeInTheDocument();
  expect(container.querySelector('.featured-spread')).not.toBeInTheDocument();
  expect(screen.getByText('Employee Attendance Payroll System')).toBeInTheDocument();
  expect(screen.queryByText('Photo Booth Application')).not.toBeInTheDocument();
  expect(screen.queryByText('Future Project')).not.toBeInTheDocument();
});

test('opens the Shopping List chapter with all four images and project credits', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /view images for shopping list application/i }));

  const dialog = screen.getByRole('dialog', { name: /shopping list application/i });
  expect(within(dialog).getAllByRole('img')).toHaveLength(4);
  expect(within(dialog).getByText('UI/UX Designer')).toBeInTheDocument();
  expect(within(dialog).getByText(/Developer · Michael Nacaya/)).toBeInTheDocument();
});

test('does not render a Certificates tab or page', () => {
  const { container } = render(<App />);

  expect(screen.queryByRole('link', { name: /certificates/i })).not.toBeInTheDocument();
  expect(container.querySelector('#certificates')).not.toBeInTheDocument();
});

test('shows Domingo’s current social links', () => {
  render(<App />);

  expect(screen.getAllByRole('link', { name: 'GitHub' })[0]).toHaveAttribute('href', 'https://github.com/Domingoancog42');
  expect(screen.getAllByRole('link', { name: 'LinkedIn' })[0]).toHaveAttribute('href', 'https://www.linkedin.com/in/domingo-ancog-999b72389');
  expect(screen.getAllByRole('link', { name: 'Instagram' })[0]).toHaveAttribute('href', 'https://www.instagram.com/dzong_21/');
});

test('shows AI development agents in the Developer Skill Set', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /view all skills/i }));
  ['OpenAI Codex', 'Cursor', 'Claude', 'Antigravity', 'GitHub Copilot'].forEach((tool) => {
    expect(screen.getByText(new RegExp(tool, 'i'))).toBeInTheDocument();
  });
});

test('submits contact messages to the Gmail SMTP endpoint', async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });

  try {
    render(<App />);
    fireEvent.change(screen.getByLabelText('YOUR NAME'), { target: { value: 'Portfolio Visitor' } });
    fireEvent.change(screen.getByLabelText('YOUR EMAIL'), { target: { value: 'visitor@example.com' } });
    fireEvent.change(screen.getByLabelText('YOUR MESSAGE'), { target: { value: 'I would like to discuss a new project.' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/message sent/i)).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost/my-portfolio/my-portfolio/api/contact.php',
      expect.objectContaining({ method: 'POST' }),
    );
    const request = global.fetch.mock.calls[0][1];
    expect(JSON.parse(request.body)).toEqual(expect.objectContaining({
      name: 'Portfolio Visitor',
      email: 'visitor@example.com',
      subject: 'Portfolio Contact',
    }));
  } finally {
    global.fetch = originalFetch;
  }
});
