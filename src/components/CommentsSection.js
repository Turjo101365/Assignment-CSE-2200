import { useState } from 'react';
import { COMMENTS_PER_PAGE, useComments } from '../hooks/useComments';
import { Comment } from './Comment';

/** The list of comments with the form and the pages. */
export function CommentsSection() {
  const { comments, post, react, report } = useComments();
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const pageCount = Math.ceil(comments.length / COMMENTS_PER_PAGE);
  const visible = comments.slice(page * COMMENTS_PER_PAGE, (page + 1) * COMMENTS_PER_PAGE);

  const submit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    post(text);
    setPage(0);
    setDraft('');
  };

  return (
    <div className="comments-box">
      <div className="comments-title">
        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
      </div>
      <hr className="divider" />
      <form className="comment-form" onSubmit={submit}>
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
      {visible.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          onReact={(reaction) => react(comment.id, reaction)}
          onReport={() => report(comment.id)}
        />
      ))}
      <nav className="pagination" aria-label="Comment pages">
        {Array.from({ length: pageCount }, (_, num) => (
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
