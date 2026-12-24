import { useState } from 'react';

export function ReactionsBar() {
  const reactions = [
    { label: 'Like', percent: '20%' },
    { label: 'Love', percent: '60%' },
    { label: 'Angry', percent: '5%' },
    { label: 'Sad', percent: '5%' },
  ];
  const [active, setActive] = useState(null);

  return (
    <div className="reactions-bar" role="group" aria-label="React to this article">
      {reactions.map((r, idx) => (
        <button
          type="button"
          key={r.label}
          className={`reaction${active === idx ? ' active' : ''}`}
          aria-pressed={active === idx}
          onClick={() => setActive(active === idx ? null : idx)}
        >
          <span className="reaction-label">{r.label}</span>
          <span className="reaction-percent">{r.percent}</span>
        </button>
      ))}
    </div>
  );
}
