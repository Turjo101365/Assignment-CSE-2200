import { useState } from 'react';
import { commentsData } from '../data/comments';

export const COMMENTS_PER_PAGE = 2;

/** "24 December 2026", the format the sample comments use */
export function formatCommentDate(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Every comment with what the reader did to it. The state lives here, so it survives a change of page. */
export function useComments() {
  const [comments, setComments] = useState(() => commentsData.flat().map((comment, index) => ({ ...comment, id: `sample-${index}` })));

  const update = (id, change) => setComments((all) => all.map((comment) => (comment.id === id ? { ...comment, ...change(comment) } : comment)));

  return {
    comments,
    post: (text) => {
      const comment = { id: `own-${Date.now()}`, isOwn: true, author: 'You', date: formatCommentDate(new Date()), text, likes: 0, dislikes: 0 };
      setComments((all) => [comment, ...all]);
    },
    react: (id, reaction) => update(id, (comment) => ({ reaction: comment.reaction === reaction ? null : reaction })),
    report: (id) => update(id, (comment) => ({ reported: !comment.reported })),
  };
}
