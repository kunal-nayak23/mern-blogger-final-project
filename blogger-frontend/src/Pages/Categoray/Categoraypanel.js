import { DataGrid } from '@mui/x-data-grid';
import * as React from 'react';
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FetchCategoray, DeleteCategoray } from './CategorayStore/CategoraySlice';
import Swal from 'sweetalert2';

const columns = (onDelete) => [
  {
    field: 'category_name',
    headerName: 'Category Name',
    width: 200,
  },
  {
    field: 'description',
    headerName: 'Description',
    width: 300,
  },
  {
    field: 'created',
    headerName: 'Created Date',
    width: 200,
    renderCell: (params) => {
      if (!params.row.created) return '';
      return new Date(params.row.created).toLocaleDateString('en-IN');
    },
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 150,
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

const Categoraypanel = () => {
  const dispatch = useDispatch();
  const { catData, loading } = useSelector((state) => state.CategorayR);

  useEffect(() => {
    dispatch(FetchCategoray());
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
        dispatch(DeleteCategoray(id)).unwrap().then(() => {
          Swal.fire('Deleted!', 'Category has been deleted.', 'success');
        });
      }
    });
  };

  return (
    <Box sx={{ height: 500, width: '100%' }}>
      <h2>Category</h2>
      <div style={{ margin: '20px 0' }}>
        <Button variant="outlined" color="primary">
          <Link to={'cat'} style={{ textDecoration: 'none', color: 'inherit' }}>
            Add
          </Link>
        </Button>
      </div>
      <DataGrid
        rows={Array.isArray(catData) ? catData : []}
        columns={columns(handleDelete)}
        getRowId={(row) => row._id || row.id}
        loading={loading}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default Categoraypanel;
