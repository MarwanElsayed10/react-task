// main api url
const API_BASE_URL = "https://jsonplaceholder.typicode.com";

const apiService = {
  // fetching data
  async fetchPosts() {
    const response = await fetch(`${API_BASE_URL}/posts`);
    if (!response.ok) throw new Error("Failed to fetch posts");
    return response.json();
  },
  // creating a new post and post it to the api
  async createPost(postData) {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    });
    if (!response.ok) throw new Error("Failed to create post");
    return response.json();
  },
  // fetching post by id to show post details
  async fetchPostById(id) {
    const response = await fetch(`${API_BASE_URL}/posts/${id}`);
    if (!response.ok) throw new Error("Failed to fetch post");
    return response.json();
  },
};

export default apiService;
