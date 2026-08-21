import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the manga portfolio and its primary navigation', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/DOMINGO/i);
  expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /selected pages from the build log/i })).toBeInTheDocument();
});

test('renders a plain background with no decorative background layer', () => {
  const { container } = render(<App />);

  expect(container.querySelector('.manga-background')).not.toBeInTheDocument();
  expect(container.querySelector('.anime-background')).not.toBeInTheDocument();
  expect(container.querySelector('.manga-site')).toBeInTheDocument();
  expect(container.querySelector('.manga-ink-splash')).toBeInTheDocument();
  expect(container.querySelector('.manga-brush-stroke')).toBeInTheDocument();
});

test('shows the supplied HRIS, Shopping List, and Game Development projects', () => {
  render(<App />);

  expect(screen.getAllByText('HRIS Management System').length).toBeGreaterThan(0);
  expect(screen.getByText('Shopping List Application')).toBeInTheDocument();
  expect(screen.getByText('Game Development Project')).toBeInTheDocument();
  expect(screen.getByText('FEATURED PROJECT · #001')).toBeInTheDocument();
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

test('shows the Certificates chapter with every certificate card', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: /04 CERTIFICATES/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /proof of the training behind the builds/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Responsive Web Design' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Mobile App Development with Flutter' })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /view the .* certificate/i })).toHaveLength(6);
  expect(screen.queryByText(/THE JOURNEY/i)).not.toBeInTheDocument();
});

test('opens a certificate in the viewer with its credential details', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /view the react front-end development certificate/i }));

  const dialog = screen.getByRole('dialog', { name: /react front-end development/i });
  expect(within(dialog).getByText('META-REACT-9F2K41')).toBeInTheDocument();
  expect(within(dialog).getByText('SEPTEMBER 2024')).toBeInTheDocument();
  expect(within(dialog).getAllByRole('link', { name: /verify credential/i }).length).toBeGreaterThan(0);

  fireEvent.click(within(dialog).getByRole('button', { name: /close certificate/i }));
  expect(screen.queryByRole('dialog', { name: /react front-end development/i })).not.toBeInTheDocument();
});

test('shows Domingo’s current contact links in the Final Chapter', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'domingo.ancog42@gmail.com' })).toHaveAttribute('href', 'mailto:domingo.ancog42@gmail.com');
  expect(screen.getByRole('link', { name: 'github.com/Domingoancog42' })).toHaveAttribute('href', 'https://github.com/Domingoancog42');
  expect(screen.getByRole('link', { name: 'www.linkedin.com/in/domingo-ancog-999b72389' })).toHaveAttribute('href', 'https://www.linkedin.com/in/domingo-ancog-999b72389');
});

test('shows AI development agents in the Developer Skill Set', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'AI DEVELOPMENT TOOLS' })).toBeInTheDocument();
  ['OpenAI Codex', 'Cursor', 'Claude', 'Antigravity', 'GitHub Copilot'].forEach((tool) => {
    expect(screen.getByText(tool)).toBeInTheDocument();
  });
});

test('submits contact messages to the Gmail SMTP endpoint', async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });

  try {
    render(<App />);
    fireEvent.change(screen.getByLabelText('NAME'), { target: { value: 'Portfolio Visitor' } });
    fireEvent.change(screen.getByLabelText('EMAIL'), { target: { value: 'visitor@example.com' } });
    fireEvent.change(screen.getByLabelText('SUBJECT'), { target: { value: 'Project inquiry' } });
    fireEvent.change(screen.getByLabelText('MESSAGE'), { target: { value: 'I would like to discuss a new project.' } });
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
      subject: 'Project inquiry',
    }));
  } finally {
    global.fetch = originalFetch;
  }
});
