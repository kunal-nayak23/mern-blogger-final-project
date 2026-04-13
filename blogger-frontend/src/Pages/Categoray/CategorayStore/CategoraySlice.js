import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const FetchCategoray = createAsyncThunk(
    'FetchCategoray',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get('http://localhost:5000/category/catlist');
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const AddCategoray = createAsyncThunk(
    'AddCategoray',
    async (CatData, { dispatch, rejectWithValue }) => {
        try {
            await axios.post('http://localhost:5000/category/addcat', CatData, {
                headers: { token: localStorage.getItem('token') },
            });
            dispatch(FetchCategoray());
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const UpdateCategoray = createAsyncThunk(
    'UpdateCategoray',
    async ({ id, CatData }, { dispatch, rejectWithValue }) => {
        try {
            await axios.put(`http://localhost:5000/category/updatecat/${id}`, CatData, {
                headers: { token: localStorage.getItem('token') },
            });
            dispatch(FetchCategoray());
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const DeleteCategoray = createAsyncThunk(
    'DeleteCategoray',
    async (catId, { rejectWithValue }) => {
        try {
            await axios.delete(`http://localhost:5000/category/deletecat/${catId}`, {
                headers: { token: localStorage.getItem('token') },
            });
            return catId;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const CategoraySlice = createSlice({
    name: 'CategoraySlice',
    initialState: {
        catData: [],
        IsEditing: false,
        selectedCategory: null,
        loading: false,
        error: null,
    },
    reducers: {
        IsEditingOpen: (state, action) => {
            state.IsEditing = true;
            state.selectedCategory = action.payload;
        },
        IsEditingClose: (state) => {
            state.IsEditing = false;
            state.selectedCategory = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(FetchCategoray.pending, (state) => { state.loading = true; })
            .addCase(FetchCategoray.fulfilled, (state, action) => {
                state.loading = false;
                state.catData = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(FetchCategoray.rejected, (state) => { state.loading = false; })
            .addCase(DeleteCategoray.fulfilled, (state, action) => {
                const deletedId = action.payload;
                state.catData = state.catData.filter(
                    (cat) => (cat._id || cat.id) !== deletedId
                );
            });
    },
});

export const { IsEditingOpen, IsEditingClose } = CategoraySlice.actions;
export default CategoraySlice.reducer;