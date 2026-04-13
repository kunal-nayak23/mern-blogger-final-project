import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchComments = createAsyncThunk(
    'comments/fetchComments',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('http://localhost:5000/comment/commentsdata');
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addComment = createAsyncThunk(
    'comments/addComment',
    async (commentData, { dispatch, rejectWithValue }) => {
        try {
            await axios.post('http://localhost:5000/comment/Postcommnents', commentData, {
                headers: { token: localStorage.getItem('token') }
            });
            // Refetch all comments with populated data after adding
            dispatch(fetchComments());
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteComment = createAsyncThunk(
    'comments/deleteComment',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`http://localhost:5000/comment/deletecommnents/${id}`, {
                headers: { token: localStorage.getItem('token') }
            });
            return id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const commentSlice = createSlice({
    name: 'comments',
    initialState: {
        comments: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchComments.pending, (state) => { state.loading = true; })
            .addCase(fetchComments.fulfilled, (state, action) => {
                state.loading = false;
                state.comments = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(fetchComments.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(deleteComment.fulfilled, (state, action) => {
                state.comments = state.comments.filter(c => c._id !== action.payload);
            });
    }
});

export default commentSlice.reducer;
