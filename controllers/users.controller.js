const apiClient = require("../clients/apiClient");

async function getUserById(id) {
  return apiClient.get(`/users/${id}`);
}

module.exports = {
  getUserById,
};