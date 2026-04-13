import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TextField, Button, InputAdornment,
  FormControl, InputLabel, Select, MenuItem,
} from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import DescriptionIcon from '@mui/icons-material/Description';
import { useDispatch } from 'react-redux';
import { addComment } from '../../Stores/CommentSlice';
import { useNavigate } from 'react-router-dom';

const Addcomments = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [commentInput, setCommentInput] = useState({
    comment: '',
    subject: '',
    status: '1',
    arti_id: '',
    user_id: '',
  });

  const [postList, setPostList] = useState([]);
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/post/posts')
      .then((res) => setPostList(res.data))
      .catch((err) => console.log(err));

    axios.get('http://localhost:5000/users/getuser')
      .then((res) => setUserList(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(addComment(commentInput)).unwrap().then(() => {
      navigate('/commentpanel');
    }).catch(err => console.log(err));
  };

  const cancelHandler = () => {
    navigate('/commentpanel');
  };

  return (
    <div id="content" style={{ padding: '20px', backgroundColor: 'rgb(237, 229, 229)', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Add Comment</h2>

        <TextField
          required
          id="comment"
          label="Comment"
          value={commentInput.comment}
          onChange={(e) => setCommentInput({ ...commentInput, comment: e.target.value })}
          fullWidth
          InputProps={{ startAdornment: (<InputAdornment position="start"><CategoryIcon /></InputAdornment>) }}
          sx={{ mb: 2 }}
        />

        <TextField
          required
          id="subject"
          label="Subject"
          value={commentInput.subject}
          onChange={(e) => setCommentInput({ ...commentInput, subject: e.target.value })}
          fullWidth
          InputProps={{ startAdornment: (<InputAdornment position="start"><DescriptionIcon /></InputAdornment>) }}
          sx={{ mb: 2 }}
        />

        <FormControl required sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="post_label">Select Post</InputLabel>
          <Select
            labelId="post_label"
            label="Select Post"
            value={commentInput.arti_id}
            onChange={(e) => setCommentInput({ ...commentInput, arti_id: e.target.value })}
          >
            {postList.map((post) => (
              <MenuItem key={post._id} value={post._id}>{post.title}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl required sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="user_label">Select User</InputLabel>
          <Select
            labelId="user_label"
            label="Select User"
            value={commentInput.user_id}
            onChange={(e) => setCommentInput({ ...commentInput, user_id: e.target.value })}
          >
            {userList.map((user) => (
              <MenuItem key={user._id} value={user._id}>{user.fname} {user.lname}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button variant="contained" color="primary" type="submit" sx={{ mr: 2 }}>
          Submit
        </Button>
        <Button variant="outlined" color="secondary" onClick={cancelHandler}>
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default Addcomments;
