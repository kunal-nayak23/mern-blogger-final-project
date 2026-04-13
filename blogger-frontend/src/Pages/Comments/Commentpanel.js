import { DataGrid } from '@mui/x-data-grid';
import * as React from 'react';
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchComments, deleteComment } from '../../Stores/CommentSlice';
import Swal from 'sweetalert2';

const columns = (onDelete) => [
  { field: 'comment', headerName: 'Comment', width: 250 },
  {
    field: 'arti_id',
    headerName: 'Post Title',
    width: 200,
    renderCell: (params) => params.row.arti_id?.title || '',
  },
  {
    field: 'user_id',
    headerName: 'User Name',
    width: 200,
    renderCell: (params) => {
      const u = params.row.user_id;
      return u ? `${u.fname} ${u.lname}` : '';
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

const Commentpanel = () => {
  const dispatch = useDispatch();
  const { comments, loading } = useSelector((state) => state.CommentR);

  useEffect(() => {
    dispatch(fetchComments());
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
        dispatch(deleteComment(id)).unwrap().then(() => {
          Swal.fire('Deleted!', 'Comment has been deleted.', 'success');
        });
      }
    });
  };

  return (
    <Box sx={{ height: 500, width: '100%' }}>
      <h2>Comments</h2>
      <div style={{ margin: '20px 0' }}>
        <Button variant="outlined" color="primary">
          <Link to="/comments" style={{ textDecoration: 'none', color: 'inherit' }}>
            Add New Comment
          </Link>
        </Button>
      </div>
      <DataGrid
        rows={Array.isArray(comments) ? comments : []}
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

export default Commentpanel;
