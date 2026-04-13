import { configureStore } from '@reduxjs/toolkit'
import AuthorReducer from './AuthorSlice'
import CategoryReducer from '../Pages/Categoray/CategorayStore/CategoraySlice'
import PostReducer from './PostSlice'
import CommentReducer from './CommentSlice'

export default configureStore({
    reducer: {
        AuthorR : AuthorReducer,
        CategorayR : CategoryReducer,
        PostR: PostReducer,
        CommentR: CommentReducer
    }
})