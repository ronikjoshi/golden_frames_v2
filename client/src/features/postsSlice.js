import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../api";

// GET all posts
export const getPosts = createAsyncThunk("posts/getPosts", async () => {
  const { data } = await api.fetchPosts();
  return data;
});

// CREATE a post
export const createPost = createAsyncThunk("posts/createPost", async (postData) => {
  const { data } = await api.createPost(postData);
  return data;
});

// UPDATE a post
export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async ({ id, updatedPost }) => {
    const { data } = await api.updatePost(id, updatedPost);
    return data;
  }
);

// DELETE a post
export const deletePost = createAsyncThunk("posts/deletePost", async (id) => {
  await api.deletePost(id);
  return id;
});

// LIKE a post ✅
export const likePost = createAsyncThunk("posts/likePost", async (id) => {
  const { data } = await api.likePost(id);
  return data;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPosts.fulfilled, (state, action) => action.payload)
      .addCase(createPost.fulfilled, (state, action) => {
        state.push(action.payload);
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        return state.map((post) =>
          post._id === action.payload._id ? action.payload : post
        );
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        return state.filter((post) => post._id !== action.payload);
      })
      .addCase(likePost.fulfilled, (state, action) => {
        return state.map((post) =>
          post._id === action.payload._id ? action.payload : post
        );
      });
  },
});

export default postsSlice.reducer;
