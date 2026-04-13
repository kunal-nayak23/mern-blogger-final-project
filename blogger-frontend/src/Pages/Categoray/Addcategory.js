import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, InputAdornment } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import DescriptionIcon from '@mui/icons-material/Description';
import { useDispatch } from 'react-redux';
import { AddCategoray } from './CategorayStore/CategoraySlice';

const Addcategory = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [catInput, setcatInput] = useState({
    category_name: '',
    description: '',
  });

  function handleSubmit(event) {
    event.preventDefault();
    dispatch(AddCategoray(catInput)).unwrap().then(() => {
      navigate('/categoraypanel');
    }).catch(err => console.log(err));
  }

  function cancleHandler() {
    navigate('/categoraypanel');
  }

  return (
    <div id="content" style={{ padding: '20px', backgroundColor: 'rgb(237, 229, 229)', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Add Category</h2>
        <TextField
          required
          id="category_name"
          name="category_name"
          label="Category Name"
          value={catInput.category_name}
          onChange={(event) =>
            setcatInput({ ...catInput, category_name: event.target.value })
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
          id="description"
          name="description"
          label="Category Description"
          value={catInput.description}
          onChange={(event) =>
            setcatInput({ ...catInput, description: event.target.value })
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

        <Button variant="contained" color="primary" type="submit" sx={{ mr: 2 }}>
          Submit
        </Button>
        <Button variant="outlined" color="secondary" onClick={cancleHandler}>
          Cancel
        </Button>
      </form>
    </div>
  );
};

export default Addcategory;
