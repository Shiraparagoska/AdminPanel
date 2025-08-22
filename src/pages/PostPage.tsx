import React, { useState, useEffect } from "react";
import { Post } from "../types/api";
import apiRequest from "../utils/api";

const PostPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [perPage, setPerPage] = useState(9);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    loadPosts();
  }, [currentPage]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await apiRequest(`/manage/posts?page=${currentPage}&per_page=${perPage}`);
      
 // Читаем заголовки пагинации
 const pageCount = response.headers.get('x-pagination-page-count');
 const perPageHeader = response.headers.get('x-pagination-per-page');
 const totalCount = response.headers.get('x-pagination-total-count');
 
 // Обновляем состояние пагинации
 setTotalPages(pageCount ? parseInt(pageCount) : 0);
 setPerPage(perPageHeader ? parseInt(perPageHeader) : 9);
 setTotalCount(totalCount ? parseInt(totalCount) : 0);
      const postsData = await response.json();
      setPosts(postsData);
    } catch (err) {
      setError("Ошибка загрузки постов");
    } finally {
      setLoading(false);
    }
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };
  
  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div>
      <h1>Посты</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>Автор: {post.authorName}</p>
        </div>
      ))}
      <div>
        <button onClick={prevPage} disabled={currentPage === 1}>
          Назад
        </button>
        <span>Страница {currentPage} из {totalPages}</span>
        <button onClick={nextPage} disabled={currentPage === totalPages}>
          Вперед
        </button>
      </div>
    </div>
  );
};

export default PostPage;
