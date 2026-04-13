const apiClient = require("../clients/apiClient");

async function getPostById(id) {
  return apiClient.get(`/posts/${id}`);
}

async function createPost(body) {
  return apiClient.post("/posts", body);
}

module.exports = {
  getPostById,
  createPost,
};