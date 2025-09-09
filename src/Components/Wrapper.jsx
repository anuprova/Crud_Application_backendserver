// import { useState } from 'react';
// import { Outlet } from 'react-router-dom';
// import Sidebar from './Sidebar';
// import Navbar from './Navbar';
// import { Box } from '@mui/material';

// const Wrapper = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <Box>
//       {/* Navbar with menu button */}
//       {/* <Navbar onMenuClick={() => setOpen(true)} /> */}

//       {/* Sidebar */}
//       <Sidebar open={open} close={() => setOpen(false)} />

//       {/* Main Content */}
//       <Box sx={{ mt: 8, p: 2 }}>
//         <Outlet />
//       </Box>
//     </Box>
//   );
// };

// export default Wrapper;

import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Box } from "@mui/material";

const Wrapper = () => {
  const [open, setOpen] = useState(false);
const isAuth = JSON.parse(localStorage.getItem("loginData"));
  console.log("isAuth", isAuth);
 
  return (
    <Box>
      {/* Navbar with menu button */}
      <Navbar onMenuClick={() => setOpen(true)} />

      {/* Sidebar */}
      <Sidebar open={open} onClose={() => setOpen(false)} />

      {/* Main Content */}
      <Box sx={{ mt: 8, p: 2 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default Wrapper;
