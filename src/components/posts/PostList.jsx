import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AUTHORS, POSTS_PER_PAGE } from "../../utils/constants";
// loader import
import Loader from "../common/loader";
// lucide-react icons import
import { ScrollText, Search } from "lucide-react";

const PostList = ({ posts, isLoading }) => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAuthor, setSelectedAuthor] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
// handle typing in search field
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };
// handles changing author
  const handleAuthorChange = (e) => {
    setSelectedAuthor(e.target.value);
    setCurrentPage(1);
  };
// handles filtering posts for search and show matching post
  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.body.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAuthor =
      selectedAuthor === 'All' || post.userId === parseInt(selectedAuthor);

    return matchesSearch && matchesAuthor;
  });

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const displayedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
// handles clicking on a different number of page
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
// handles rendering the page after clicking on page number
  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, 5);
    } else if (currentPage >= totalPages - 2) {
      for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
    } else {
      for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
    }

    return (
      // number of total pages shown
      <div className="flex justify-center gap-1 mt-4 py-4 border-t border-gray-200 rounded-b-2xl bg-white">
        <button onClick={() => handlePageChange(1)} disabled={currentPage === 1} className="px-3 py-1 rounded-4xl border-gray-200 border">«</button>
        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="px-3 py-1 rounded-4xl border-gray-200 border">‹</button>

        {pages.map(page => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={currentPage === page ? 'bg-blue-500 text-white px-3 py-1 rounded-4xl' : 'px-3 py-1 rounded-4xl border-gray-200 border'}
          >
            {page}
          </button>
        ))}

        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="px-3 py-1 rounded-4xl border-gray-200 border">›</button>
        <button onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages} className="px-3 py-1 rounded-4xl border-gray-200 border">»</button>
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center rounded-t-xl px-3 py-2 bg-white">
        <div className="flex items-center gap-2 ">
          <ScrollText size={24} />
          <h2 className="text-lg font-semibold">Post List</h2>
        </div>

        <button
          onClick={() => navigate('/create')}
          className="text-[#808080] flex items-center gap-2"
        >
          <span className="text-lg">+</span>
          Create a new post
        </button>
      </div>

      {/* Content */}
      <div className="bg-white/80 backdrop-blur rounded-b-xl shadow-xl pt-4">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative ml-3 ">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 " size={18} />
            <input
              type="text"
              placeholder="Search for a post..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full px-4 py-2.5 pl-10 bg-white rounded-4xl border-none focus-within:outline-none"
            />
          </div>

          <div className="w-52 flex items-center">
            <label>Author:</label>
            <select
              value={selectedAuthor}
              onChange={handleAuthorChange}
              className="w-full mx-2 px-4 py-2.5 rounded-lg bg-white border-none focus-within:outline-none"
            >
              <option value="All">All</option>
              {AUTHORS.map(author => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>
        </div>
              {/* posts shown */}
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <div className="divide-y divide-gray-100">
              {displayedPosts.map(post => (
                <button
                  key={post.id}
                  onClick={() => navigate(`/posts/${post.id}`)}
                  className="w-full text-left px-4 py-4 hover:bg-gray-50"
                >
                  {post.title}
                </button>
              ))}
            </div>
          {/* handles if post wasn't found */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-16 text-gray-500">
                No posts found<br /> try again! <br /> Hint: try using VPN
              </div>
            )}
            {/* handles pagination */}
            {filteredPosts.length > 0 && renderPagination()}
          </>
        )}
      </div>
    </div>
  );
};

export default PostList;
