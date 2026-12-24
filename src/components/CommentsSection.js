import { useState } from 'react';
import { COMMENTS_PER_PAGE, useComments } from '../hooks/useComments';
import { Comment } from './Comment';
import { CommentForm } from './CommentForm';

/** The list of comments with the form and the pages. */
export function CommentsSection() {
  const { comments, post, reply, react, report } = useComments();
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(comments.length / COMMENTS_PER_PAGE);
  const visible = comments.slice(page * COMMENTS_PER_PAGE, (page + 1) * COMMENTS_PER_PAGE);

  return (
    <div className="comments-box">
      <div className="comments-title">
        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
      </div>
      <hr className="divider" />
      <CommentForm
        label="Write your comment"
        placeholder="Write your comment.."
        button="Post"
        onSend={(text) => { post(text); setPage(0); }}
      />
      {visible.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          onReact={(reaction) => react(comment.id, reaction)}
          onReply={(text) => reply(comment.id, text)}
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
