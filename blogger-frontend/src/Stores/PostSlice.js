import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchPosts = createAsyncThunk(
    'posts/fetchPosts',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('http://localhost:5000/post/posts');
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addPost = createAsyncThunk(
    'posts/addPost',
    async (postData, { dispatch, rejectWithValue }) => {
        try {
            await axios.post('http://localhost:5000/post/addpost', postData, {
                headers: { token: localStorage.getItem('token') }
            });
            // Refetch all posts with populated data after adding
            dispatch(fetchPosts());
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deletePost = createAsyncThunk(
    'posts/deletePost',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`http://localhost:5000/post/deletepost/${id}`, {
                headers: { token: localStorage.getItem('token') }
            });
            return id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const postSlice = createSlice({
    name: 'posts',
    initialState: {
        posts: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => { state.loading = true; })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(deletePost.fulfilled, (state, action) => {
                state.posts = state.posts.filter(post => post._id !== action.payload);
            });
    }
});

export default postSlice.reducer;
