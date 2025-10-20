import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Button,
  Typography,
  Rating,
  CardMedia,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField
} from '@mui/material';
import { getAllSpotAPI, updateSpotAPI } from '../service/allAPI';
import { Link } from 'react-router-dom';


import Modal from '@mui/material/Modal';
import Swal from 'sweetalert2';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


function SpotCards() {

  //modal
  const [open, setOpen] = React.useState(false);
  const handleOpen = (spot) => {
    setSelectedSpot(spot)  //for storing selected spot datas
    setOpen(true);//modal open
  }


  const handleClose = () => setOpen(false);

  //for pre-datas presenting the form

  const [selectedSpot, setSelectedSpot] = useState(null)



  const [spots, setSpots] = useState([]);//storing data
  const [filterDistrict, setFilterDistrict] = useState('All');

  // ✅ get spot
  const getSpots = async () => {
    try {
      const result = await getAllSpotAPI();
      setSpots(result.data || []);
    } catch (error) {
      console.error('Error fetching spots:', error);
      setSpots([]);
    }
  };

  useEffect(() => {
    getSpots();
  }, []);



  //update/edit

  const updateSpot = async () => {
    if (!selectedSpot) return;

    try {
      const result = await updateSpotAPI(selectedSpot.id, selectedSpot)//passing id
      console.log(result);
      console.log(result.data.id);



      if (result.status === 200) {


        Swal.fire({
          title: "Success",
          text: "Spot updated successfully",
          icon: "success",
          confirmButtonText: 'OK'
        });
        handleClose()
        getSpots();//list refreshing
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: "error",
          confirmButtonText: 'Back'
        });
      }
    } catch (error) {
      console.error(error)
      alert('Something went wrong')
    }
  }



  // ✅ Get all unique districts from spots
  const districts = ['All', ...new Set(spots.map((s) => s.district))];

  // ✅ Filtered spots
  const filteredSpots =
    filterDistrict === 'All'
      ? spots
      : spots.filter((spot) => spot.district === filterDistrict);

  return (
    <>
      <Typography
        variant="h4"
        align="center"
        sx={{ mt: 4, color: '#00695c', fontWeight: 'bold' }}
      >
        🌴 Explore Kerala Spots 🌴
      </Typography>

      {/* ---------- Filter Dropdown ---------- */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          my: 3,
          gap: 3

        }}
      >
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by District</InputLabel>
          <Select
            value={filterDistrict}
            label="Filter by District"
            onChange={(e) => setFilterDistrict(e.target.value)}
          >
            {districts.map((d, index) => (
              <MenuItem key={index} value={d}>
                {d}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Link to="/history" style={{ textDecoration: 'none' }}>
          <Button
            variant="contained"
            
            sx={{ px: 4, py: 1, borderRadius: 2 ,backgroundColor:'#0d8b2cff'}}
          >
            📜 View History
          </Button>
        </Link>
      </Box>



      {/* ---------- Spot Cards ---------- */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 3,
          p: 4,
        }}
      >
        {filteredSpots.length > 0 ? (
          filteredSpots.map((spot, index) => (
            <Card
              key={index}
              sx={{
                minWidth: 275,
                maxWidth: 400,
                mx: 'auto',
                p: 2,
                borderRadius: 3,
                boxShadow: 6,
                background: 'linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%)',
                transition: 'transform 0.3s ease-in-out',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: 10,
                },
              }}
            >
              {spot.image && (
                <CardMedia
                  component="img"
                  height="200"
                  image={spot.image}
                  alt={spot.name}
                  sx={{ borderRadius: 2, mb: 2 }}
                />
              )}

              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 'bold', color: '#00695c' }}
                  align="center"
                >
                  {spot.name}
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ color: '#00796b', mb: 1 }}
                  align="center"
                >
                  {spot.district}
                </Typography>

                <Typography
                  sx={{ color: 'text.secondary', mb: 1.5 }}
                  align="center"
                >
                  {spot.description}
                </Typography>

                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Rating value={Number(spot.rating)} readOnly />
                </Box>
              </CardContent>

              <CardActions sx={{ justifyContent: 'center' }}>
                <Button
                  size="small"
                  variant="contained"
                  sx={{
                    backgroundColor: '#00796b',
                    '&:hover': { backgroundColor: '#004d40' },
                    color: '#fff',
                    borderRadius: 2,
                    px: 3,
                  }}
                  onClick={() => handleOpen(spot)} //to pass spot in modal
                >
                  Edit Spot
                </Button>
              </CardActions>
            </Card>
          ))
        ) : (
          <Typography
            align="center"
            color="text.secondary"
            sx={{ gridColumn: '1/-1' }}
          >
            No spots found for this district.
          </Typography>
        )}
      </Box>



      <div>


        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style} style={{ width: '60%' }}>
            <Typography id="modal-modal-title" variant="h6" component="h2" align='center'>
              📝 Add a New Spot
            </Typography>
            <Box component="form">
              <TextField
                label="Spot Name"
                name="name"
                value={selectedSpot?.name || ''}
                onChange={(e) => {
                  setSelectedSpot({ ...selectedSpot, name: e.target.value })
                }}

                fullWidth
                required
                sx={{ mb: 2 }}
              />

              <TextField
                label="Image URL"
                name="image"
                value={selectedSpot?.image || ''}
                onChange={(e) => {
                  setSelectedSpot({ ...selectedSpot, image: e.target.value })
                }}

                fullWidth
                required
                sx={{ mb: 2 }}

                placeholder="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk6aUnzzFollAO4ZCbauodp8KxfBPrFiR2FQ&s"
              />

              <TextField
                select
                label="District"
                name="district"
                value={selectedSpot?.district || ''}
                onChange={(e) => {
                  setSelectedSpot({ ...selectedSpot, district: e.target.value })
                }}

                fullWidth
                required
                sx={{ mb: 2 }}
              >
                {districts.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Description"
                name="description"
                value={selectedSpot?.description || ''}
                onChange={(e) => {
                  setSelectedSpot({ ...selectedSpot, description: e.target.value })
                }}
                multiline
                rows={4}
                fullWidth
                required
                sx={{ mb: 2 }}
              />

              <Box sx={{ mb: 2 }}>
                <Typography>Rating:</Typography>
                <Rating
                  name="rating"
                  value={Number(selectedSpot?.rating) || 0}
                  onChange={(e, newValue) => {
                    setSelectedSpot({ ...selectedSpot, rating: newValue })
                  }}

                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>

                <Link to={"/spot-cards"}>
                  <Button variant="outlined" color="error" onClick={handleClose}>
                    Cancel
                  </Button>
                </Link>



                <Button variant="contained" color="success" onClick={updateSpot}>
                  Update
                </Button>


              </Box>
            </Box>

          </Box>
        </Modal>
      </div>
    </>
  );
}

export default SpotCards;
