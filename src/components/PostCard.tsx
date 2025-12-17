import { Link } from 'react-router-dom';
import type { Post } from '../types/Post';

interface Props {
  post: Post;
}

function PostCard({ post }: Props) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>

      {/* Переходим на страницу конкретного поста */}
      <Link to={`/posts/${post.id}`}>
        Читать полностью
      </Link>
    </div>
  );
}

export default PostCard;
