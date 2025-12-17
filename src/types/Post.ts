// Тип одного поста, чтобы не писать any
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
