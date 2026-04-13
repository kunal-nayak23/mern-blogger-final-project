import './App.css';
import Sidebar from './component/Sidebar/Sidebar';
import Box from '@mui/material/Box';
import { Routes, Route ,BrowserRouter } from "react-router-dom"
import Authorpanel from './Pages/Authors/Authorpanel';
import Categoraypanel from './Pages/Categoray/Categoraypanel';
import Postpanel from './Pages/Posts/Postpanel';
import Commentpanel from './Pages/Comments/Commentpanel';
import Accountpanel from './Pages/Accounts/Accountpanel';
import Accounts from './Pages/Accounts/Accounts';

import Addcomments from './Pages/Comments/Addcomments';
import AddPosts from './Pages/Posts/AddPosts';
import Addcategory from './Pages/Categoray/Addcategory';
import Loginform from './Pages/login/Loginform';
import Register from './Pages/login/Register';
import Logout from './Pages/Logout/Logout';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
      
        <Box sx={{ display: 'flex', marginTop: '64px', backgroundColor: '#FFF', paddingBottom: '64px' }}>
          <Sidebar />
          <Box component="main" sx={{ flexGrow: 1, p: 3, boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
              <Routes>
                <Route path="author" element={<Authorpanel />} />
                <Route path="categoraypanel" element={<Categoraypanel />} />
                <Route path="commentpanel" element={<Commentpanel />} />
                <Route path="accountpanel" element={<Accountpanel />} />
                <Route path="postpanel" element={<Postpanel />} />
               
                <Route path="accounts" element={<Accounts />} />
               
                <Route path="comments" element={<Addcomments />} />
                <Route path="posts" element={<AddPosts />} />

                <Route path="categoraypanel/cat" element={<Addcategory />} />

                <Route path="/" element={<Loginform />} />
                <Route path="register" element={<Register />} />
                <Route path="logout" element={<Logout />} />
              </Routes> 

          </Box>
        </Box>
      </BrowserRouter>
    </div>
  );
}

export default App;
