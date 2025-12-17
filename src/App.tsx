import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PostsListPage from './pages/PostsListPage';
import PostDetailsPage from './pages/PostDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PostsListPage />} />
        <Route path="/posts/:id" element={<PostDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
