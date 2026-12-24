import './App.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthorProfile } from './components/AuthorProfile';
import { Home } from './pages/Article';
export { formatCommentDate } from './components/CommentsSection';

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
