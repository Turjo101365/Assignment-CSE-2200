import { Link } from 'react-router-dom';

export function AuthorProfile() {
  return (
    <div className="profile-card">
      <div className="circle" aria-hidden="true"></div>
      <h2>Author Name</h2>
      <p>Lorem Ipsum Dolor</p>
      <Link to="/" className="back-link">← Back to the article</Link>
    </div>
  );
}
