import { useEffect, useState } from 'react';
import { fetchPosts } from '../api/postsApi';
import type { Post } from '../types/Post';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';

function PostsListPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetchPosts(limit, page)
      .then((response) => {
        setPosts(response.data);
        setTotal(response.totalCount);
      })
      .finally(() => setLoading(false));
  }, [limit, page]);

  return (
    <div>
      <h1>Список постов</h1>

      {/* Выбор количества постов на странице */}
      <select
        value={limit}
        onChange={(e) => {
          setLimit(Number(e.target.value));
          setPage(1); // при смене лимита возвращаемся на первую страницу
        }}
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
      </select>

      {loading && <p>Загрузка...</p>}

      {!loading && posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      <Pagination
        total={total}
        limit={limit}
        currentPage={page}
        onPageChange={setPage}
      />
    </div>
  );
}

export default PostsListPage;
