import { useEffect, useState } from "react";
import apiService from "../services/api";

const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.fetchPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addPost = (newPost) => {
    const postWithFullData = {
      ...newPost,
      id: posts.length + 1,
    };
    setPosts((prev) => [postWithFullData, ...prev]);
  };

  return { posts, isLoading, error, addPost, refetch: fetchPosts };
};
export default usePosts;
