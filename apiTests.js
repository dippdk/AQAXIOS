const axios = require("axios");

const BASE_URL = "https://jsonplaceholder.typicode.com";

async function runTests() {
  try {
    // 1. GET /posts/1
    const getPostResponse = await axios.get(`${BASE_URL}/posts/1`);
    console.log("TEST 1: GET /posts/1");
    console.log("Status:", getPostResponse.status);
    console.log("Data:", getPostResponse.data);

    if (getPostResponse.status !== 200) {
      throw new Error("TEST 1 failed: status is not 200");
    }

    if (
      getPostResponse.data.id !== 1 ||
      typeof getPostResponse.data.title !== "string" ||
      typeof getPostResponse.data.body !== "string"
    ) {
      throw new Error("TEST 1 failed: response data is incorrect");
    }

    console.log("TEST 1 passed\n");

    // 2. GET /users/1
    const getUserResponse = await axios.get(`${BASE_URL}/users/1`);
    console.log("TEST 2: GET /users/1");
    console.log("Status:", getUserResponse.status);
    console.log("Data:", getUserResponse.data);

    if (getUserResponse.status !== 200) {
      throw new Error("TEST 2 failed: status is not 200");
    }

    if (
      getUserResponse.data.id !== 1 ||
      typeof getUserResponse.data.name !== "string" ||
      typeof getUserResponse.data.email !== "string"
    ) {
      throw new Error("TEST 2 failed: response data is incorrect");
    }

    console.log("TEST 2 passed\n");

    // 3. GET /comments/1
    const getCommentResponse = await axios.get(`${BASE_URL}/comments/1`);
    console.log("TEST 3: GET /comments/1");
    console.log("Status:", getCommentResponse.status);
    console.log("Data:", getCommentResponse.data);

    if (getCommentResponse.status !== 200) {
      throw new Error("TEST 3 failed: status is not 200");
    }

    if (
      getCommentResponse.data.id !== 1 ||
      typeof getCommentResponse.data.name !== "string" ||
      typeof getCommentResponse.data.email !== "string" ||
      typeof getCommentResponse.data.body !== "string"
    ) {
      throw new Error("TEST 3 failed: response data is incorrect");
    }

    console.log("TEST 3 passed\n");

    // 4. POST /posts
    const createPostBody = {
      title: "My test post",
      body: "This is a test body",
      userId: 1,
    };

    const postResponse = await axios.post(`${BASE_URL}/posts`, createPostBody);
    console.log("TEST 4: POST /posts");
    console.log("Status:", postResponse.status);
    console.log("Data:", postResponse.data);

    if (postResponse.status !== 201) {
      throw new Error("TEST 4 failed: status is not 201");
    }

    if (
      postResponse.data.title !== createPostBody.title ||
      postResponse.data.body !== createPostBody.body ||
      postResponse.data.userId !== createPostBody.userId
    ) {
      throw new Error("TEST 4 failed: response data is incorrect");
    }

    console.log("TEST 4 passed\n");

    // 5. POST /comments
    const createCommentBody = {
      name: "Diana Test",
      email: "diana@test.com",
      body: "This is my test comment",
      postId: 1,
    };

    const postCommentResponse = await axios.post(
      `${BASE_URL}/comments`,
      createCommentBody
    );

    console.log("TEST 5: POST /comments");
    console.log("Status:", postCommentResponse.status);
    console.log("Data:", postCommentResponse.data);

    if (postCommentResponse.status !== 201) {
      throw new Error("TEST 5 failed: status is not 201");
    }

    if (
      postCommentResponse.data.name !== createCommentBody.name ||
      postCommentResponse.data.email !== createCommentBody.email ||
      postCommentResponse.data.body !== createCommentBody.body ||
      postCommentResponse.data.postId !== createCommentBody.postId
    ) {
      throw new Error("TEST 5 failed: response data is incorrect");
    }

    console.log("TEST 5 passed\n");

    console.log("All tests passed successfully");
  } catch (error) {
    console.error("Test execution failed");
    console.error(error.message);
  }
}

runTests();