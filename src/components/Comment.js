import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Comment({ id, author, date, text, likes = 0, dislikes = 0 }) {
  const isOwn = typeof id === 'string' && id.startsWith('own-');
  const [reaction, setReaction] = useState(null);
  const [reported, setReported] = useState(false);

  return (
    <div className="comment-row">
      <div className="circle" aria-hidden="true"></div>
      <div className="comment-content">
        <div className="comment-header">
          {isOwn ? <span className="author-name">{author}</span> : <Link to="/author" className="author-name">{author}</Link>},{' '}
          <span className="comment-date">{date}</span>
          {!isOwn && (
            <button type="button" className="report-link" aria-pressed={reported} onClick={() => setReported(!reported)}>
              {reported ? 'Reported' : 'Report'}
            </button>
          )}
        </div>
        <div className="comment-text">{text}</div>
        <div className="comment-actions">
          <button
            type="button"
            className={`comment-reaction${reaction === 'like' ? ' active' : ''}`}
            aria-pressed={reaction === 'like'}
            onClick={() => setReaction(reaction === 'like' ? null : 'like')}
          >
            Like {likes + (reaction === 'like' ? 1 : 0)}
          </button>
          <button
            type="button"
            className={`comment-reaction${reaction === 'dislike' ? ' active' : ''}`}
            aria-pressed={reaction === 'dislike'}
            onClick={() => setReaction(reaction === 'dislike' ? null : 'dislike')}
          >
            Dislike {dislikes + (reaction === 'dislike' ? 1 : 0)}
          </button>
          <button type="button" className="reply-link">Reply</button>
        </div>
      </div>
    </div>
  );
}
