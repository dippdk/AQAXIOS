const apiClient = require("../clients/apiClient");

async function getCommentById(id) {
  return apiClient.get(`/comments/${id}`);
}

async function createComment(body) {
  return apiClient.post("/comments", body);
}

module.exports = {
  getCommentById,
  createComment,
};