// import React from "react";
// import {
//   AppBar,
//   Toolbar,
//   IconButton,
//   Typography,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemText,
//   Box,
//   ListItemIcon,
//   Divider
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import InboxIcon from "@mui/icons-material/Inbox";
// import MailIcon from "@mui/icons-material/Mail";
// import { Link } from "react-router-dom";   // ⬅️ Link import করো

// const Sidebar = () => {
//   const [open, setOpen] = React.useState(false);

//   const toggleDrawer = (newOpen) => () => {
//     setOpen(newOpen);
//   };

//   const DrawerList = (
//     <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
//       <List>
//         {/* Product List */}
//         <ListItem disablePadding>
//           <ListItemButton component={Link} to="/admin/productlist">
//             <ListItemIcon>
//               <InboxIcon />
//             </ListItemIcon>
//             <ListItemText primary="Product List" />
//           </ListItemButton>
//         </ListItem>

//         {/* Product Add */}
//         <ListItem disablePadding>
//           <ListItemButton component={Link} to="/admin/productadd">
//             <ListItemIcon>
//               <MailIcon />
//             </ListItemIcon>
//             <ListItemText primary="Product Add" />
//           </ListItemButton>
//         </ListItem>
//       </List>
//       <Divider />
//     </Box>
//   );

//   return (
//     <div>
//       {/* Navbar */}
//       <AppBar position="static">
//         <Toolbar>
//           {/* Menu Icon Button */}
//           <IconButton
//             edge="start"
//             color="inherit"
//             aria-label="menu"
//             onClick={toggleDrawer(true)}
//           >
//             <MenuIcon />
//           </IconButton>
//           <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
//             My App
//           </Typography>
//         </Toolbar>
//       </AppBar>

//       {/* Sidebar Drawer */}
//       <Drawer open={open} onClose={toggleDrawer(false)}>
//         {DrawerList}
//       </Drawer>
//     </div>
//   );
// };

// export default Sidebar;


import * as React from "react";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Link } from "react-router-dom";

const Sidebar = ({ open, onClose }) => {
  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <List sx={{ width: 250 }}>
        <ListItem button component={Link} to="/admin/productlist" onClick={onClose}>
          <ListItemText primary="Product List" />
        </ListItem>

        <ListItem button component={Link} to="/admin/productadd" onClick={onClose}>
          <ListItemText primary="Add Product" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
