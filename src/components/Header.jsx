import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: '#f3d31fff' }} >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img src="https://img.freepik.com/premium-vector/download-this-beautiful-flat-illustration-hill-station_203633-6195.jpg" alt="" style={{ width: "50px" }} />


            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link to={"/"} style={{textDecoration:'none',color:'white',fontSize:'25px'}}>TRAVELUST EXPLORER🌴</Link>
            </Typography>
           <Link to={"/spot-cards"} style={{textDecoration:'none',color:'white',fontSize:'25px'}}> <Button color="inherit">Find Here</Button></Link>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  )
}

export default Header