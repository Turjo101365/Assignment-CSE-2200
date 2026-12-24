import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App, { formatCommentDate } from './App';

const renderAt = (path = '/') => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

const commentsBox = () => screen.getByText(/Comments?$/).closest('.comments-box');

beforeEach(() => window.localStorage.clear());

describe('saved comments', () => {
  it('shows your comment again after a reload', async () => {
    const { unmount } = renderAt('/');
    await userEvent.type(screen.getByRole('textbox', { name: 'Write your comment' }), 'Still here{Enter}');
    unmount();
    renderAt('/');
    expect(screen.getByText('Still here')).toBeInTheDocument();
    expect(screen.getByText('7 Comments')).toBeInTheDocument();
  });

  it('falls back to the sample comments when the saved data is damaged', () => {
    window.localStorage.setItem('article-comments', '{not json');
    renderAt('/');
    expect(screen.getByText('6 Comments')).toBeInTheDocument();
  });
});

describe('article page', () => {
  beforeEach(() => renderAt('/'));

  it('counts every comment in the header', () => {
    expect(screen.getByText('6 Comments')).toBeInTheDocument();
  });

  it('reports a comment and takes it back', async () => {
    const [report] = screen.getAllByRole('button', { name: 'Report' });
    await userEvent.click(report);
    expect(report).toHaveTextContent('Reported');
    await userEvent.click(report);
    expect(report).toHaveTextContent('Report');
  });

  it('switches comment pages', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Comments page 2' }));
    expect(within(commentsBox()).getAllByText(/Second page comment/)).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Comments page 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('adds one to the like count and takes it back', async () => {
    const [like] = within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ });
    await userEvent.click(like);
    expect(like).toHaveTextContent('Like 13');
    expect(like).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(like);
    expect(like).toHaveTextContent('Like 12');
  });

  it('keeps a reaction with its own comment when the page changes', async () => {
    const [like] = within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ });
    await userEvent.click(like);
    await userEvent.click(screen.getByRole('button', { name: 'Comments page 2' }));
    const [firstOnPage2] = within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ });
    expect(firstOnPage2).toHaveAttribute('aria-pressed', 'false');
  });

  it('still shows a reaction after leaving the page and coming back', async () => {
    const goTo = (page) => userEvent.click(screen.getByRole('button', { name: `Comments page ${page}` }));
    await userEvent.click(within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ })[0]);
    await goTo(2);
    await goTo(1);
    expect(within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ })[0]).toHaveTextContent('Like 13');
  });

  it('starts a new page when a page is full', async () => {
    await userEvent.type(screen.getByRole('textbox', { name: 'Write your comment' }), 'One more{Enter}');
    expect(within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ })).toHaveLength(2);
    await userEvent.click(screen.getByRole('button', { name: 'Comments page 4' }));
    expect(within(commentsBox()).getAllByRole('button', { name: /^Like \d+$/ })).toHaveLength(1);
  });

  it('adds a reply under its comment', async () => {
    await userEvent.click(screen.getAllByRole('button', { name: 'Reply' })[0]);
    await userEvent.type(screen.getByRole('textbox', { name: 'Reply to Author Name' }), 'I agree{Enter}');
    expect(within(screen.getByRole('list', { name: 'Replies' })).getByText('I agree')).toBeInTheDocument();
    expect(screen.queryByRole('textbox', { name: 'Reply to Author Name' })).not.toBeInTheDocument();
    expect(screen.getByText('6 Comments')).toBeInTheDocument();
  });

  it('closes the reply form without sending', async () => {
    await userEvent.click(screen.getAllByRole('button', { name: 'Reply' })[0]);
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('list', { name: 'Replies' })).not.toBeInTheDocument();
  });

  it('deletes only your own comment', async () => {
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: 'Write your comment' }), 'Oops{Enter}');
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.queryByText('Oops')).not.toBeInTheDocument();
    expect(screen.getByText('6 Comments')).toBeInTheDocument();
  });

  it('selects and clears an article reaction', async () => {
    const love = screen.getByRole('button', { name: /Love/ });
    await userEvent.click(love);
    expect(love).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(love);
    expect(love).toHaveAttribute('aria-pressed', 'false');
  });

  it('posts a comment to the top of page 1', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Comments page 3' }));
    const box = screen.getByRole('textbox', { name: 'Write your comment' });
    await userEvent.type(box, 'Great read{Enter}');
    expect(screen.getByText('7 Comments')).toBeInTheDocument();
    expect(screen.getByText('Great read')).toBeInTheDocument();
    expect(screen.getByText('You')).toBeInTheDocument();
    expect(box).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Comments page 1' })).toHaveAttribute('aria-current', 'page');
  });

  it('does not post an empty comment', async () => {
    const post = screen.getByRole('button', { name: 'Post' });
    expect(post).toBeDisabled();
    await userEvent.type(screen.getByRole('textbox', { name: 'Write your comment' }), '   ');
    expect(post).toBeDisabled();
  });
});

describe('author page', () => {
  it('links back to the article', async () => {
    renderAt('/author');
    await userEvent.click(screen.getByRole('link', { name: /Back to the article/ }));
    expect(screen.getByText('6 Comments')).toBeInTheDocument();
  });
});

describe('formatCommentDate', () => {
  it('writes dates like the sample comments', () => {
    expect(formatCommentDate(new Date(2025, 1, 10))).toBe('10 February 2025');
  });
});
