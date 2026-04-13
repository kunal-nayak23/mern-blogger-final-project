import React, { useState } from "react";
import { TextField, Button, InputAdornment } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockIcon from '@mui/icons-material/Lock';
import EmailIcon from '@mui/icons-material/Email';
import "./Loginform.css"; 
import axios from 'axios';

function Register() {
  const navigate = useNavigate();
  const [state, setState] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    error: ""
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!state.fname || !state.lname || !state.email || !state.password) {
      setState({...state, error: "Please fill in all fields."});
      return;
    }

    axios({
      method: 'post',
      url: 'http://localhost:5000/users/adduser',
      data: {
        fname: state.fname,
        lname: state.lname,
        email: state.email,
        password: state.password,
        status: true
      }
    })
    .then(function (response) {
      navigate('/');
    })
    .catch(function (error) {
      setState({...state, error: "Registration failed."});
      console.log(error);
    });
  };

  return (
    <React.Fragment>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px' }}>
      <form autoComplete="off" onSubmit={handleSubmit} className="form-container">
        <h1>Register</h1>
        <TextField
          id="fname"
          name="fname"
          label="First Name"
          value={state.fname}
          onChange={(e) => setState({...state, fname: e.target.value})}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><AccountCircle /></InputAdornment> }}
        />
        <TextField
          id="lname"
          name="lname"
          label="Last Name"
          value={state.lname}
          onChange={(e) => setState({...state, lname: e.target.value})}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><AccountCircle /></InputAdornment> }}
        />
        <TextField
          id="email"
          name="email"
          label="Email"
          type="email"
          value={state.email}
          onChange={(e) => setState({...state, email: e.target.value})}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon /></InputAdornment> }}
        />
        <TextField
          id="password"
          name="password"
          label="Password"
          type="password"
          value={state.password}
          onChange={(e) => setState({...state, password: e.target.value})}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment> }}
        />
        
        {state.error && <div className="error-message" style={{color: 'red', marginBottom: '15px'}}>{state.error}</div>}

        <Button variant="outlined" color="secondary" type="submit">
          Signup
        </Button>
      </form>
      <small>
        Already have an account? <Link to="/">Login here</Link>
      </small>
      </div>
    </React.Fragment>
  );
}

export default Register;
