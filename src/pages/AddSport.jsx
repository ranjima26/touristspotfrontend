import React, {  useState } from 'react'
import {

  Modal,
  Box,
  Typography,
  TextField,
  MenuItem,
  Rating,
  Button

} from '@mui/material';
import { Link } from 'react-router-dom';
import { addSpotAPI } from '../service/allAPI';
import Swal from 'sweetalert2'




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


const districts = ['Kasaragod', 'Kannur', 'Kozhikkod','Wayanad','Malappuram','Palakkad','Trissure','Eranakulam','Idukki','Kottayam','Alappuzha','Pathanamthitta','Kollam','Thiruvananthapuram'];


function AddSport() {

  // const [spots, setSpots] = useState([])

  const [userInput, setUserInput] = useState({
    name: '',
    district: '',
    description: '',
    rating: 0,
    image: ''

  })




  //add spot

  const handleSubmit = async () => {

    const { name, district, description, rating, image } = userInput

    if (name && district && description && rating && image) {

      const result = await addSpotAPI(userInput)
      console.log(result.data || result);
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'New spot added successfully!',
      });
      handleClose()
      setUserInput({ name: '', district: '', description: '', rating: 0, image: '' });
     

    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: '<a href="#">Why do I have this issue?</a>'
      });
    }
  }


  



  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      {/* <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h4" gutterBottom sx={{ color: 'green' }}>
            📝 Add a New Spot
          </Typography>

          <Box component="form" >
            <TextField
              label="Spot Name"
              name="name"
              value={userInput.name}
              onChange={handleChange}

              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              select
              label="District"
              name="district"
              value={userInput.district}
              onChange={handleChange}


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
                value={userInput.description}
              onChange={handleChange}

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
                

              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button type="submit" variant="contained" color="success">
                Submit
              </Button>
              <Link to={'/'}><Button variant="outlined" color="error" >
                Cancel
              </Button></Link>

            </Box>
          </Box>
        </Paper>
      </Container>

 */}
      <h1 className='text-center text-success mt-4'>KERALA THE GODS OWN COUNTRY</h1>
      <h3 className='text-center text-danger'>Explore Kerala🌴</h3>

      <div className="container py-5">
        <div className="row mb-4">
          {/* Image 1 */}
          <div className="col-12 col-md-6 mb-4">
            <img
              src="https://keralatourpackagesguide.com/wp-content/uploads/2017/01/Muthappan.jpg"
              alt="Image 1"
              className="img-fluid rounded"
            />
          </div>

          {/* Image 2 */}
          <div className="col-12 col-md-6 mb-4">
            <img
              src="https://s7ap1.scene7.com/is/image/incredibleindia/kumarakom-backwaters-kumarakom-kerala-attr-hero-1?qlt=82&ts=1727367710450"
              alt="Image 2"
              className="img-fluid rounded"
            
            />
          </div>
        </div>

        <div className="row">
          {/* Image 3 */}
          <div className="col-12 col-md-6 mb-4">
            <img
              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/c9/7b/10/ranipuram-hills.jpg?w=900&h=500&s=1"
              alt="Image 3"
              className="img-fluid rounded"
            />
          </div>

          {/* Image 4 */}
          <div className="col-12 col-md-6 mb-4">
            <img
              src="https://www.sreestours.com/blog/wp-content/uploads/2022/06/Best-Beach-in-Kerala.jpg"
              alt="Image 4"
              className="img-fluid rounded"
            />
          </div>
        </div>
      </div>

      <div className="text-center mb-5">
        <Button onClick={handleOpen}
          variant="contained"
          sx={{
            backgroundColor: '#31af0e',
            color: '#fff', '&:hover': { backgroundColor: '#278c0b', }
          }}> Click To Add </Button>
      </div>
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
                value={userInput.name}
                onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
                fullWidth
                required
                sx={{ mb: 2 }}
              />

              <TextField
                label="Image URL"
                name="image"
                value={userInput.image}
                fullWidth
                required
                sx={{ mb: 2 }}
                onChange={(e) => setUserInput({ ...userInput, image: e.target.value })}
                placeholder="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk6aUnzzFollAO4ZCbauodp8KxfBPrFiR2FQ&s"
              />

              <TextField
                select
                label="District"
                name="district"
                value={userInput.district}
                onChange={(e) => setUserInput({ ...userInput, district: e.target.value })}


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
                value={userInput.description}
                onChange={(e) => setUserInput({ ...userInput, description: e.target.value })}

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
                  value={Number(userInput.rating)}
                  onChange={(e, newValue) => {
                    setUserInput((prev) => ({ ...prev, rating: newValue }));
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>

                <Link to={"/"}>
                  <Button variant="outlined" color="error" onClick={handleClose}>
                    Cancel
                  </Button>
                </Link>

                
                <Link to={"/spot-cards"}>
                <Button type="submit" variant="contained" color="success" onClick={handleSubmit}>
                  Submit
                </Button>
                </Link>

              </Box>
            </Box>

          </Box>
        </Modal>
      </div>


    </>
  )
}

export default AddSport