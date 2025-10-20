import React, { useState, useEffect } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  
  Rating,
  CardMedia
} from '@mui/material';
import { getAllSpotAPI, deleteSpotAPI } from '../service/allAPI';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';





function History() {

  const [spots, setSpots] = useState([]);//storing data

  //to fetch all spots
  const fetchSpots = async () => {
    try {
      const result = await getAllSpotAPI();
      setSpots(result.data || []);
    } catch (error) {
      console.error('Error fetching spots:', error);
    }
  };

  useEffect(() => {
    fetchSpots();
  }, []);


  //deletespot
  const handleDelete = async (id) => {
    if (!id) {
      console.log("invalid id", id); // checking passing id
      return;
    }


    try {
      const result = await deleteSpotAPI(id);
      console.log(result);
      if (result.status === 200) {

        Swal.fire({
          title: "Deleted",
          text: "Spot deleted successfully",
          icon: "success",
          confirmButtonText: 'OK'
        });
        // setSpots(spots.filter((spots) => spots.id !== id));
           fetchSpots();
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to delete Spot",
          text: "error",
          confirmButtonText: 'Back'
        });
      }


    } catch (err) {
      console.error(err)
      Swal.fire({
          icon: "error",
          title: "Error ",
          text: "Something went wrong while deleting.",
          confirmButtonText: 'Back'
        });
    }
  }


  return (
    <>
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, color: '#00695c', fontWeight: 'bold' }}>
          🕘 Spot History
        </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
    <Link to="/">
      <Button variant="contained" sx={{backgroundColor:'#078033ff'}}>
        ⬅️ Back to Home
      </Button>
    </Link>
  </Box>


        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 3,
          }}
        >
          {spots.length > 0 ? (
            spots.map((spot) => (
              <Card
                key={spot.id}
                sx={{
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
                  <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', color: '#00695c' }}>
                    {spot.name}
                  </Typography>
                  <Typography variant="h6" align="center" sx={{ color: '#00796b', mb: 1 }}>
                    {spot.district}
                  </Typography>
                  <Typography align="center" sx={{ color: 'text.secondary', mb: 1.5 }}>
                    {spot.description}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    <Rating value={Number(spot.rating)} readOnly />
                  </Box>
                  {/* 🗓️ Timestamp */}
                  {spot.createdAt && (
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                      <CalendarTodayIcon fontSize="small" sx={{ mr: 1 }} />
                      <Typography variant="body2">
                        {new Date(spot.createdAt).toLocaleString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(spot.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))
          ) : (
            <Typography align="center" color="text.secondary" sx={{ gridColumn: '1/-1' }}>
              No history available.
            </Typography>
          )}
        </Box>
      </Box>





    </>
  )
}

export default History
