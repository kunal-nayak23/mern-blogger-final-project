import React, { useState } from 'react';
import { TextField, Button, InputAdornment } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import DescriptionIcon from '@mui/icons-material/Description';
import EventIcon from '@mui/icons-material/Event';
import { useDispatch } from 'react-redux';
import { UpdateCategoray, IsEditingClose } from './CategorayStore/CategoraySlice';

const EditCategory = (props) => {
  const dispatch = useDispatch();
  const [catInput, setCatInput] = useState({
    category_name: props.selectedCategory.category_name || '',
    description: props.selectedCategory.description || '',
  });

  function handleSubmit(event) {
    event.preventDefault();
    const id = props.selectedCategory._id || props.selectedCategory.id;
    dispatch(UpdateCategoray({ id, CatData: catInput })).unwrap().then(() => {
      dispatch(IsEditingClose());
    });
  }

  function cancelHandler() {
    dispatch(IsEditingClose());
  }

  return (
    <div id="content" style={{ padding: '20px', backgroundColor: 'rgb(237, 229, 229)', boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: '20px' }}>Update Category</h2>
        <TextField
          required
          id="category_name"
          label="Category Name"
          value={catInput.category_name}
          onChange={(event) => setCatInput({ ...catInput, category_name: event.target.value })}
          fullWidth
          InputProps={{ startAdornment: (<InputAdornment position="start"><CategoryIcon /></InputAdornment>) }}
          sx={{ mb: 2 }}
        />

        <TextField
          required
          id="description"
          label="Category Description"
          value={catInput.description}
          onChange={(event) => setCatInput({ ...catInput, description: event.target.value })}
          fullWidth
          InputProps={{ startAdornment: (<InputAdornment position="start"><DescriptionIcon /></InputAdornment>) }}
          sx={{ mb: 2 }}
        />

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

export default EditCategory;
