import type { Post } from '../types/Post';

const BASE_URL = 'https://jsonplaceholder.typicode.com';


// Получаем список постов с лимитом и страницей
export async function fetchPosts(limit: number, page: number) {
  const response = await fetch(
    `${BASE_URL}/posts?_limit=${limit}&_page=${page}`
  );

  // JSONPlaceholder возвращает общее количество постов в заголовке
  const totalCount = Number(response.headers.get('X-Total-Count'));

  const data: Post[] = await response.json();

  return {
    data,
    totalCount,
  };
}

// Получаем один пост по id
export async function fetchPostById(id: string) {
  const response = await fetch(`${BASE_URL}/posts/${id}`);
  const data: Post = await response.json();
  return data;
}
