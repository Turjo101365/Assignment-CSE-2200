import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

function AuthorProfile() {
  return (
    <div className="profile-card">
      <div className="circle"></div>
      <h2>Author Name</h2>
      <p>Lorem Ipsum Dolor</p>
    </div>
  );
}

function ReactionsBar() {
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

const commentsData = [
  [
    {
      author: "Author Name",
      likes: 12,
      dislikes: 1,
      date: "10 February 2025",
      text: "Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor",
    },
    {
      author: "Author Name",
      likes: 12,
      dislikes: 1,
      date: "10 February 2025",
      text: "Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor",
    },
  ],
  [
    {
      author: "Author Name",
      likes: 12,
      dislikes: 1,
      date: "11 February 2025",
      text: "Second page comment. Lorem Ipsum Dolor Lorem Ipsum Dolor.",
    },
    {
      author: "Author Name",
      likes: 12,
      dislikes: 1,
      date: "11 February 2025",
      text: "Second page comment. Lorem Ipsum Dolor Lorem Ipsum Dolor.",
    },
  ],
  [
    {
      author: "Author Name",
      likes: 12,
      dislikes: 1,
      date: "12 February 2025",
      text: "Third page comment. Lorem Ipsum Dolor.",
    },
    {
      author: "Author Name",
      likes: 12,
      dislikes: 1,
      date: "12 February 2025",
      text: "Third page comment. Lorem Ipsum Dolor.",
    },
  ],
];

function Comment({ author, date, text, likes = 0, dislikes = 0 }) {
  const [reaction, setReaction] = useState(null);

  return (
    <div className="comment-row">
      <div className="circle" aria-hidden="true"></div>
      <div className="comment-content">
        <div className="comment-header">
          <Link to="/author" className="author-name">{author}</Link>, <span className="comment-date">{date}</span>
          <button type="button" className="report-link">Report</button>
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

function CommentsSection() {
  const [page, setPage] = useState(0);
  const totalComments = commentsData.reduce((sum, pageComments) => sum + pageComments.length, 0);

  return (
    <div className="comments-box">
      <div className="comments-title">
        {totalComments} {totalComments === 1 ? 'Comment' : 'Comments'}
      </div>
      <hr className="divider" />
      <input className="comment-input" placeholder="Write your comment.." aria-label="Write your comment" />
      {commentsData[page].map((c, i) => (
        <Comment key={`${page}-${i}`} {...c} />
      ))}
      <nav className="pagination" aria-label="Comment pages">
        {commentsData.map((_, num) => (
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
function Home() {
  return (
    <div className="App">
      <h1 className='Subsection'>Section {">"} subsection</h1>
      <h2 className='SecondLine'>Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor</h2>
      <p className='para1'>Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum DolorLorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor</p>
      <div className='rectangle'></div>
      <p className='para2'>Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum Dolor Lorem Ipsum</p>
      <div className="author-row">
       <div className='circle'></div>
        <div className="author-info">
          <Link to="/author" className="author-name">Author Name</Link>
          <div className="author-date">7 January 2025</div>
        </div>
       </div>
       <hr className="divider" />
       <p className='para3'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet animi facere inventore officia perspiciatis molestias esse ducimus. Illum eveniet provident odit, iusto, quidem harum placeat veniam voluptate, pariatur ad inventore? Recusandae ipsum reprehenderit cupiditate. At, ratione aspernatur eum repellendus totam eligendi quos dolor vel sint. Exercitationem quidem vel iure eius Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequuntur corrupti corporis ipsam ea ratione sequi officiis, libero voluptatibus magni error inventore maxime in. Numquam illo reprehenderit repellendus repellat rerum, excepturi iure consectetur minima cumque eaque odit fuga magni ullam, explicabo tempore? Alias nulla cumque ab, repudiandae quis exercitationem facilis, sint consequuntur nesciunt in iure maxime dignissimos vero unde! Sint adipisci dignissimos ullam culpa, illo dolores rem mollitia quidem inventore iure accusantium quisquam unde consequuntur fugit, rerum earum quo ea necessitatibus tenetur error sunt nisi! Repudiandae distinctio omnis praesentium laborum, corporis cupiditate nihil odit vel, debitis corrupti, facere consectetur! Dolore, magni.</p>
       <hr className="divider" />
        <ReactionsBar />
        <CommentsSection />
    </div>
  );
}


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/author" element={<AuthorProfile />} />
      </Routes>
    </Router>
  );
}


export default App;
