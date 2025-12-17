interface Props {
  total: number;
  limit: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

function Pagination({ total, limit, currentPage, onPageChange }: Props) {
  const totalPages = Math.ceil(total / limit);

  // Генерируем массив страниц: [1, 2, 3 ...]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination">
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          disabled={page === currentPage}
        >
          {page}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
