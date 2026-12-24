import { useState } from 'react';
import { commentsData } from '../data/comments';
import { Comment } from './Comment';

/** "24 December 2026", the format the sample comments use */
export function formatCommentDate(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function CommentsSection() {
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(commentsData);
  const [draft, setDraft] = useState('');
  const totalComments = pages.reduce((sum, pageComments) => sum + pageComments.length, 0);

  const postComment = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const comment = { id: `own-${Date.now()}`, author: 'You', date: formatCommentDate(new Date()), text, likes: 0, dislikes: 0 };
    setPages(([first, ...rest]) => [[comment, ...first], ...rest]);
    setPage(0);
    setDraft('');
  };

  return (
    <div className="comments-box">
      <div className="comments-title">
        {totalComments} {totalComments === 1 ? 'Comment' : 'Comments'}
      </div>
      <hr className="divider" />
      <form className="comment-form" onSubmit={postComment}>
        <input
          className="comment-input"
          placeholder="Write your comment.."
          aria-label="Write your comment"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={500}
        />
        <button type="submit" className="comment-post" disabled={!draft.trim()}>
          Post
        </button>
      </form>
      {pages[page].map((c, i) => (
        <Comment key={c.id ?? `${page}-${i}`} {...c} />
      ))}
      <nav className="pagination" aria-label="Comment pages">
        {pages.map((_, num) => (
          <button
            key={num}
            className={`page-btn${page === num ? ' active' : ''}`}
            aria-label={`Comments page ${num + 1}`}
            aria-current={page === num ? 'page' : undefined}
            onClick={() => setPage(num)}
          >
            {num + 1}
          </button>
        ))}
      </nav>
    </div>
  );
}
