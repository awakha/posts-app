import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPostById } from '../api/postsApi';
import type { Post } from '../types/Post';

function PostDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    if (!id) return;

    fetchPostById(id).then(setPost);
  }, [id]);

  if (!post) {
    return <p>Загрузка...</p>;
  }

  return (
    <div>
      <Link to="/">← Назад</Link>

      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}

export default PostDetailsPage;
