import { DataGrid } from '@mui/x-data-grid';
import * as React from 'react';
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts, deletePost } from '../../Stores/PostSlice';
import Swal from 'sweetalert2';

const columns = (onDelete) => [
  { field: 'title', headerName: 'Title', width: 200 },
  {
    field: 'cat_id',
    headerName: 'Category',
    width: 180,
    renderCell: (params) => params.row.cat_id?.category_name || '',
  },
  {
    field: 'auth_id',
    headerName: 'Author',
    width: 200,
    renderCell: (params) => {
      const a = params.row.auth_id;
      return a ? `${a.first_name} ${a.last_name}` : '';
    },
  },
  {
    field: 'created',
    headerName: 'Created Date',
    width: 180,
    renderCell: (params) => {
      if (!params.row.created) return '';
      return new Date(params.row.created).toLocaleDateString('en-IN');
    },
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 120,
    renderCell: (params) => (
      <Button
        variant="contained"
        color="error"
        size="small"
        onClick={() => onDelete(params.row._id || params.row.id)}
      >
        Delete
      </Button>
    ),
  },
];

const Postpanel = () => {
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.PostR);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deletePost(id)).unwrap().then(() => {
          Swal.fire('Deleted!', 'Post has been deleted.', 'success');
        });
      }
    });
  };

  return (
    <Box sx={{ height: 500, width: '100%' }}>
      <h2>Posts</h2>
      <div style={{ margin: '20px 0' }}>
        <Button variant="outlined" color="primary">
          <Link to="/posts" style={{ textDecoration: 'none', color: 'inherit' }}>
            Add New Post
          </Link>
        </Button>
      </div>
      <DataGrid
        rows={Array.isArray(posts) ? posts : []}
        columns={columns(handleDelete)}
        getRowId={(row) => row._id || row.id}
        loading={loading}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default Postpanel;
