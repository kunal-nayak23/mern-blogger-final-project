import React, { useState, useEffect } from 'react';
import {
  TextField, InputLabel, Button, InputAdornment,
  FormLabel, Radio, FormControl, RadioGroup, FormControlLabel,
  MenuItem, Select,
} from '@mui/material';
import TitleIcon from '@mui/icons-material/Title';
import DescriptionIcon from '@mui/icons-material/Description';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addPost } from '../../Stores/PostSlice';
import { useNavigate } from 'react-router-dom';

const AddPosts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [newPost, setNewPost] = useState({
    title: '',
    description: '',
    status: '1',
    cat_id: '',
    auth_id: '',
  });
  const [catList, setCatList] = useState([]);
  const [authList, setAuthList] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/category/catlist')
      .then(res => setCatList(res.data))
      .catch(err => console.log(err));

    axios.get('http://localhost:5000/author/authlist')
      .then(res => setAuthList(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(addPost(newPost)).unwrap().then(() => {
      navigate('/postpanel');
    }).catch(err => console.log(err));
  };

  const cancelHandler = () => {
    navigate('/postpanel');
  };

  return (
    <div id="content" style={{ padding: '20px', backgroundColor: 'rgb(237, 229, 229)', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Add Post</h2>

        <TextField
          required
          id="title"
          label="Title"
          value={newPost.title}
          fullWidth
          InputProps={{ startAdornment: (<InputAdornment position="start"><TitleIcon /></InputAdornment>) }}
          sx={{ mb: 2 }}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
        />

        <TextField
          required
          id="description"
          label="Description"
          value={newPost.description}
          fullWidth
          multiline
          rows={4}
          InputProps={{ startAdornment: (<InputAdornment position="start"><DescriptionIcon /></InputAdornment>) }}
          sx={{ mb: 2 }}
          onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
        />

        <FormControl sx={{ mb: 2, minWidth: '100%' }}>
          <FormLabel>Status</FormLabel>
          <RadioGroup
            value={newPost.status}
            row
            onChange={(e) => setNewPost({ ...newPost, status: e.target.value })}
          >
            <FormControlLabel value="1" control={<Radio />} label="Active" />
            <FormControlLabel value="0" control={<Radio />} label="Inactive" />
          </RadioGroup>
        </FormControl>

        <FormControl required sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="cat_label">Select Category</InputLabel>
          <Select
            labelId="cat_label"
            label="Select Category"
            value={newPost.cat_id}
            onChange={(e) => setNewPost({ ...newPost, cat_id: e.target.value })}
          >
            {catList.map((cat) => (
              <MenuItem key={cat._id} value={cat._id}>{cat.category_name}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl required sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="auth_label">Select Author</InputLabel>
          <Select
            labelId="auth_label"
            label="Select Author"
            value={newPost.auth_id}
            onChange={(e) => setNewPost({ ...newPost, auth_id: e.target.value })}
          >
            {authList.map((auth) => (
              <MenuItem key={auth._id} value={auth._id}>{auth.first_name} {auth.last_name}</MenuItem>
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

export default AddPosts;
