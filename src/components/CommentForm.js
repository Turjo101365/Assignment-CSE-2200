import { useState } from 'react';

/** A single-line form for a comment or a reply. It empties itself after sending. */
export function CommentForm({ label, placeholder, button, onSend, autoFocus = false }) {
  const [draft, setDraft] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft('');
  };

  return (
    <form className="comment-form" onSubmit={submit}>
      <input
        className="comment-input"
        placeholder={placeholder}
        aria-label={label}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        maxLength={500}
        autoFocus={autoFocus}
      />
      <button type="submit" className="comment-post" disabled={!draft.trim()}>
        {button}
      </button>
    </form>
  );
}
