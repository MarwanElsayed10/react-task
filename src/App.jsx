import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import usePosts from './hooks/usePosts';
import Header from './components/layout/Header';
import PostList from './components/posts/PostList';
import CreatePostForm from './components/posts/CreatePostForm';
import PostDetail from './components/posts/postDetail.jsx';
import Toast from './components/common/Toast';

const App = () => {
  const [toast, setToast] = useState(null);
  const { posts, isLoading, error, addPost } = usePosts();

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handlePostCreated = (newPost) => {
    addPost(newPost);
    showToast('A new post has been successfully created!', 'success');
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        showToast('Failed to load posts', 'error');
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[url(../public/pictures/background.avif)] bg-blend-overlay bg-black/30 w-screen bg-cover bg-fixed relative overflow-hidden">
        <div className="relative z-10 min-h-screen py-8 px-4">
          <Header />

          <main>
            <Routes>
              <Route
                path="/"
                element={
                  <PostList
                    posts={posts}
                    isLoading={isLoading}
                  />
                }
              />

              <Route
                path="/create"
                element={
                  <CreatePostForm
                    onPostCreated={handlePostCreated}
                  />
                }
              />

              <Route
                path="/posts/:id"
                element={<PostDetail posts={posts} />}
              />
            </Routes>
          </main>
        </div>

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </BrowserRouter>
  );
};

export default App;
