import React, { useState, useEffect } from 'react';
import { TextField, Button, InputAdornment, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import TitleIcon from '@mui/icons-material/Title';
import DescriptionIcon from '@mui/icons-material/Description';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EventIcon from '@mui/icons-material/Event';
import axios from 'axios';

const EditPosts = (props) => {
  const [Postdata, setPostdata] = useState({
    title: props.selectedPost.title,
    description: props.selectedPost.description,
    status: props.selectedPost.status,
    created: props.selectedPost.created,
    cat_id: props.selectedPost.cat_id,
    auth_id: props.selectedPost.auth_id,
  });

  const [catList, setCatList] = useState([]);
  const [authList, setAuthList] = useState([]);

  useEffect(()=>{
      axios({
        method: 'get',
        url: 'http://localhost:5000/category/catlist',
        headers: { token: localStorage.getItem('token') },
      }).then((response) => setCatList(response.data)).catch((err)=>console.log(err));

      axios({
        method: 'get',
        url: 'http://localhost:5000/author/authlist',
        headers: { token: localStorage.getItem('token') },
      }).then((response) => setAuthList(response.data)).catch((err)=>console.log(err));
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    axios({
      method: 'put',
      url: `http://localhost:5000/post/Putpost/${props.selectedPost.id}`,
      data: Postdata,
      headers: {
        token: localStorage.getItem('token'),
      },
    })
      .then(function (response) {
        console.log(response);
        console.log('Updated successfully');
        props.setIsEditing(false);

        // Instead of making another API call here, you can update the post locally.
        // Assuming 'props.setPost' is a function to update the post data in the parent component:
        props.setPost((prevPost) => {
          const updatedPost = { ...prevPost };
          const postIndex = updatedPost.findIndex(
            (post) => post.id === props.selectedPost.id
          );
          updatedPost[postIndex] = { id: props.selectedPost.id, ...Postdata };
          return updatedPost;
        });
      })
      .catch(function (error) {
        console.log(error);
      });
  }

  function cancelHandler() {
    props.setIsEditing(false);
  }

  return (
    <div id="content" style={{ padding: '20px', backgroundColor: 'rgb(237, 229, 229)', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Update Post</h2>
        <TextField
          id="title"
          name="title"
          label="Title"
          value={Postdata.title}
          fullWidth
          onChange={(event) =>
            setPostdata({ ...Postdata, title: event.target.value })
          }
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <TitleIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <TextField
          required
          id="description"
          name="description"
          label="Description"
          value={Postdata.description}
          fullWidth
          multiline
          rows={4}
          onChange={(event) =>
            setPostdata({ ...Postdata, description: event.target.value })
          }
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <DescriptionIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <TextField
          id="status"
          name="status"
          label="Status"
          value={Postdata.status}
          fullWidth
          onChange={(event) =>
            setPostdata({ ...Postdata, status: event.target.value })
          }
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <VisibilityIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <TextField
          id="created"
          name="created"
          label="Date"
          type="date"
          value={Postdata.created}
          fullWidth
          onChange={(event) =>
            setPostdata({ ...Postdata, created: event.target.value })
          }
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EventIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <FormControl sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="cat_label">Select Category</InputLabel>
          <Select
            labelId="cat_label"
            label="Select Category"
            id="cat_id"
            value={Postdata.cat_id || ''}
            onChange={(event) => setPostdata({ ...Postdata, cat_id: event.target.value })}
          >
            {catList.map((data) => (
              <MenuItem key={data._id || data.id} value={data._id || data.id}>{data.category_name || data.cat_name}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="auth_label">Select Author</InputLabel>
          <Select
            labelId="auth_label"
            label="Select Author"
            id="auth_id"
            value={Postdata.auth_id || ''}
            onChange={(event) => setPostdata({ ...Postdata, auth_id: event.target.value })}
          >
            {authList.map((data) => (
              <MenuItem key={data._id || data.id} value={data._id || data.id}>{data.first_name} {data.last_name}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button variant="outlined" color="secondary" type="submit">
          Submit
        </Button>
        <Button variant="outlined" color="secondary" onClick={cancelHandler}>
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default EditPosts;
