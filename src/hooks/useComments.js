import { useEffect, useState } from 'react';
import { commentsData } from '../data/comments';

export const COMMENTS_PER_PAGE = 2;

/** "24 December 2026", the format the sample comments use */
export function formatCommentDate(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

const STORAGE_KEY = 'article-comments';

const sampleComments = () => commentsData.flat().map((comment, index) => ({ ...comment, id: `sample-${index}` }));

/** The comments of the last visit, or the samples when nothing usable is stored. */
function loadComments() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : sampleComments();
  } catch {
    return sampleComments();
  }
}

/** Every comment with what the reader did to it. Kept in this browser, so it survives a reload. */
export function useComments() {
  const [comments, setComments] = useState(loadComments);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Storage is full or blocked: the page still works, only without saving.
    }
  }, [comments]);

  const update = (id, change) => setComments((all) => all.map((comment) => (comment.id === id ? { ...comment, ...change(comment) } : comment)));

  const written = (text) => ({ id: `own-${Date.now()}`, isOwn: true, author: 'You', date: formatCommentDate(new Date()), text });

  return {
    comments,
    post: (text) => setComments((all) => [{ ...written(text), likes: 0, dislikes: 0 }, ...all]),
    reply: (id, text) => update(id, (comment) => ({ replies: [...(comment.replies ?? []), written(text)] })),
    remove: (id) => setComments((all) => all.filter((comment) => comment.id !== id)),
    react: (id, reaction) => update(id, (comment) => ({ reaction: comment.reaction === reaction ? null : reaction })),
    report: (id) => update(id, (comment) => ({ reported: !comment.reported })),
  };
}
