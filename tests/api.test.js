const { getPostById, createPost } = require("../controllers/posts.controller");
const { getUserById } = require("../controllers/users.controller");
const {
  getCommentById,
  createComment,
} = require("../controllers/comments.controller");
const { postBody, commentBody } = require("../data/testData");

describe("JSONPlaceholder API tests", () => {
  test("GET /posts/1", async () => {
    const response = await getPostById(1);

    expect(response.status).toBe(200);
    expect(response.data.id).toBe(1);
    expect(typeof response.data.title).toBe("string");
    expect(typeof response.data.body).toBe("string");
  });

  test("GET /users/1", async () => {
    const response = await getUserById(1);

    expect(response.status).toBe(200);
    expect(response.data.id).toBe(1);
    expect(typeof response.data.name).toBe("string");
    expect(typeof response.data.email).toBe("string");
  });

  test("GET /comments/1", async () => {
    const response = await getCommentById(1);

    expect(response.status).toBe(200);
    expect(response.data.id).toBe(1);
    expect(typeof response.data.name).toBe("string");
    expect(typeof response.data.email).toBe("string");
    expect(typeof response.data.body).toBe("string");
  });

  test("POST /posts", async () => {
    const response = await createPost(postBody);

    expect(response.status).toBe(201);
    expect(response.data.title).toBe(postBody.title);
    expect(response.data.body).toBe(postBody.body);
    expect(response.data.userId).toBe(postBody.userId);
  });

  test("POST /comments", async () => {
    const response = await createComment(commentBody);

    expect(response.status).toBe(201);
    expect(response.data.name).toBe(commentBody.name);
    expect(response.data.email).toBe(commentBody.email);
    expect(response.data.body).toBe(commentBody.body);
    expect(response.data.postId).toBe(commentBody.postId);
  });
});