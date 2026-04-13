import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TextField, Button, InputAdornment, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import DescriptionIcon from '@mui/icons-material/Description';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EventIcon from '@mui/icons-material/Event';

const  Editcomments  = (props) => {
  const [CommentInput, setCommentInput] = useState({
    comment: props.selectedComment.comment, 
    subject: props.selectedComment.subject, 
    status: props.selectedComment.status, 
    created: props.selectedComment.created, 
    arti_id: props.selectedComment.arti_id || props.selectedComment.post_id, 
    user_id: props.selectedComment.user_id,
  }); 

  const [postList, setPostList] = useState([]);
  const [userList, setUserList] = useState([]);

  useEffect(()=>{
    axios({
      method: 'get',
      url: 'http://localhost:5000/post/postData',
    }).then((response) => setPostList(response.data)).catch((err)=>console.log(err));

    axios({
      method: 'get',
      url: 'http://localhost:5000/users/getuser',
    }).then((response) => setUserList(response.data)).catch((err)=>console.log(err));
  }, []);
  function handleSubmit(event) {
    event.preventDefault();

    axios({
      method: 'put',
      url: `http://localhost:5000/comment/UpdateComments/${props.selectedComment.id}`,
      data: CommentInput,
      headers: {
        token: localStorage.getItem('token'),
      },
    })
      .then(function (response) {
        console.log(response);
        console.log('Updated successfully');
        props.setIsEditing(false);
        props.fetchCommentData();
        
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  function cancleHandler() {
    props.setIsEditing(false);
  }

  return (
    <div id="content" style={{ padding: '20px', backgroundColor: 'rgb(237, 229, 229)', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Comment Form</h2>
        <TextField
          id="comment"
          name="comment"
          label="Add Comments"
          value={CommentInput.comment}
          onChange={(event) =>
            setCommentInput({ ...CommentInput, comment: event.target.value })
          }
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <CategoryIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <TextField
          required
          id="subject"
          name="subject"
          label="Subject"
          value={CommentInput.subject}
          onChange={(event) =>
            setCommentInput({ ...CommentInput, subject: event.target.value })
          }
          fullWidth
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
          value={CommentInput.status}
          onChange={(event) =>
            setCommentInput({ ...CommentInput, status: event.target.value })
          }
          fullWidth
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
          required
          id="created"
          name="created"
          label="Date"
          type='date'
          value={CommentInput.created}
          onChange={(event) =>
            setCommentInput({ ...CommentInput, created: event.target.value })
          }
          fullWidth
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
          <InputLabel id="post_label">Select Post</InputLabel>
          <Select
            labelId="post_label"
            label="Select Post"
            id="arti_id"
            value={CommentInput.arti_id || ''}
            onChange={(event) => setCommentInput({ ...CommentInput, arti_id: event.target.value })}
          >
            {postList.map((data) => (
              <MenuItem key={data._id || data.id} value={data._id || data.id}>{data.title}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ mb: 2, minWidth: '100%' }}>
          <InputLabel id="user_label">Select User</InputLabel>
          <Select
            labelId="user_label"
            label="Select User"
            id="user_id"
            value={CommentInput.user_id || ''}
            onChange={(event) => setCommentInput({ ...CommentInput, user_id: event.target.value })}
          >
            {userList.map((data) => (
              <MenuItem key={data._id || data.id} value={data._id || data.id}>{data.fname} {data.lname}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="outlined" color="secondary" onClick={cancleHandler}>
          Cancel
        </Button>
        <Button variant="outlined" color="secondary" type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default Editcomments ;
