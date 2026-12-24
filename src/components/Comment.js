import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CommentForm } from './CommentForm';

const REACTIONS = [
  { name: 'like', label: 'Like', count: 'likes' },
  { name: 'dislike', label: 'Dislike', count: 'dislikes' },
];

/** One comment with its like and dislike buttons. */
export function Comment({ comment, onReact, onReply, onReport, onDelete }) {
  const { author, date, text, isOwn, reaction, reported, replies = [] } = comment;
  const [replying, setReplying] = useState(false);

  return (
    <div className="comment-row">
      <div className="circle" aria-hidden="true"></div>
      <div className="comment-content">
        <div className="comment-header">
          {isOwn ? <span className="author-name">{author}</span> : <Link to="/author" className="author-name">{author}</Link>},{' '}
          <span className="comment-date">{date}</span>
          {isOwn ? (
            <button type="button" className="report-link" onClick={onDelete}>Delete</button>
          ) : (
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
          <button type="button" className="reply-link" aria-expanded={replying} onClick={() => setReplying(!replying)}>
            {replying ? 'Cancel' : 'Reply'}
          </button>
        </div>
        {replying && (
          <CommentForm
            label={`Reply to ${author}`}
            placeholder="Write your reply.."
            button="Send"
            autoFocus
            onSend={(reply) => { onReply(reply); setReplying(false); }}
          />
        )}
        {replies.length > 0 && (
          <ul className="reply-list" aria-label="Replies">
            {replies.map((reply) => (
              <li key={reply.id}>
                <span className="author-name">{reply.author}</span>, <span className="comment-date">{reply.date}</span>
                <div className="comment-text">{reply.text}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
