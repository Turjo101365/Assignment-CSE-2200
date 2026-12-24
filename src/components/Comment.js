import { Link } from 'react-router-dom';

const REACTIONS = [
  { name: 'like', label: 'Like', count: 'likes' },
  { name: 'dislike', label: 'Dislike', count: 'dislikes' },
];

/** One comment with its like and dislike buttons. */
export function Comment({ comment, onReact, onReport }) {
  const { author, date, text, isOwn, reaction, reported } = comment;

  return (
    <div className="comment-row">
      <div className="circle" aria-hidden="true"></div>
      <div className="comment-content">
        <div className="comment-header">
          {isOwn ? <span className="author-name">{author}</span> : <Link to="/author" className="author-name">{author}</Link>},{' '}
          <span className="comment-date">{date}</span>
          {!isOwn && (
            <button type="button" className="report-link" aria-pressed={Boolean(reported)} onClick={onReport}>
              {reported ? 'Reported' : 'Report'}
            </button>
          )}
        </div>
        <div className="comment-text">{text}</div>
        <div className="comment-actions">
          {REACTIONS.map(({ name, label, count }) => (
            <button
              key={name}
              type="button"
              className={`comment-reaction${reaction === name ? ' active' : ''}`}
              aria-pressed={reaction === name}
              onClick={() => onReact(name)}
            >
              {label} {comment[count] + (reaction === name ? 1 : 0)}
            </button>
          ))}
          <button type="button" className="reply-link">Reply</button>
        </div>
      </div>
    </div>
  );
}
