import React, { useEffect, useState } from 'react'
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Paper,
} from '@mui/material';
import { green, amber } from '@mui/material/colors';
import { red } from '@mui/material/colors';

import { getSpotAPI } from '../service/allAPI';
import { Link } from 'react-router-dom';


function Home() {


  const [spots, setSpots] = useState([]) //holds all fetched tourist spot

  const [filteredSpots, setFilteredSpots] = useState([]) //holds the filtered list based on user input

  useEffect(() => {
    getSpotAPI().then((res) => {
      setSpots(res.data)

    })
      .catch((err) => console.error(err))
  }, [])

  //filtering based district

  const handleFilter = (filter) => {
    const { district } = filter;

    if (district) {
      const result = spots.filter((spot) => spot.district === district)
      setFilteredSpots(result)
    } else {
      setFilteredSpots(spots)//shows all info no dist is selected time
    }
  }


  return (
    <>
      <Container maxWidth="lg" sx={{
        mt: 4
      }}>
       
        <Paper
          elevation={3}
          sx={{
            backgroundColor: green[700],
            color: amber[50],
            p: 4,
            borderRadius: 2,
            mb: 4,
            textAlign: 'center',

          }}
        >
          <Typography variant="h3" gutterBottom>
            🌴 Travelust Explorer
          </Typography>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Discover Kerala’s hidden gems—from misty hills to serene backwaters.
          </Typography>
          <Link to={'/add'}>
            <Button
              sx={{ backgroundColor: red[500], color: '#fff' }}
              variant="contained">
              Add New Spot
            </Button>
          </Link>

        </Paper>

        {/* About Section */}
        <Box
          sx={{
            backgroundColor: amber[50],
            borderLeft: `6px solid ${green[700]}`,
            p: 3,
            mb: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ color: green[800] }}>
            About Travelust Explorer
          </Typography>
          <Typography variant="body1" sx={{ color: green[900] }}>
            Travelust Explorer is your digital guide to Kerala’s most enchanting destinations. Whether you're planning a weekend getaway or a cultural deep dive, our platform helps you discover hidden gems, filter by district or rating, and even contribute your own favorite spots. Let the journey begin!
          </Typography>
        </Box>

        {/* 🔄 Bootstrap Carousel Section */}
        <div id="carouselExample" className="carousel slide mb-4" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div class="carousel-caption d-none d-md-block">
                <h5>KUTTANAD</h5>
                <p>Kuttanad is a region in Kerala, India, known as the "Rice Bowl of Kerala," famous for its vast paddy fields and backwaters located below sea level. It is a geographical marvel covering parts of the Alappuzha, Kottayam, and Pathanamthitta districts, and features a unique landscape of rivers, canals, and coconut groves</p>
              </div>
              <img src="https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Flarge-desktop%2Fkerala-visuals-1714756369_966a6aeb7550ce9efd98.webp&w=3840&q=75" className="d-block w-100" alt="Food & Drinks" style={{ height: '500px' }} />
            </div>
            <div className="carousel-item">
              <div class="carousel-caption d-none d-md-block">
                <h5>ATHIRAPPILLI WATERFALLS</h5>
                <p>Athirapilly Falls is situated in Athirappilly Panchayat in Chalakudy Taluk of Thrissur District in Kerala, India on the Chalakudy River, which originates from the upper reaches of the Western Ghats at the entrance to the Sholayar ranges. It is the largest waterfall in Kerala</p>
              </div>
              <img src="https://images.travelandleisureasia.com/wp-content/uploads/sites/3/2023/12/21115102/athirapally-waterfall.jpeg" className="d-block w-100" alt="City Breaks" style={{ height: '500px' }} />
            </div>
            <div className="carousel-item">
              <div class="carousel-caption d-none d-md-block">
                <h5>BEKAL FORT</h5>
                <p>Bekal Fort is a medieval fort built by Shivappa Nayaka of Keladi in 1650 AD, at Bekal. It is the largest fort in Kerala</p>
              </div>
              <img src="https://i0.wp.com/www.tusktravel.com/blog/wp-content/uploads/2023/01/Bekal-Fort-Kasaragod-Kerala.jpg?fit=1200%2C763&ssl=1" className="d-block w-100" alt="Nature" style={{ height: '500px' }} />

            </div>
            {/* Add more items as needed */}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>

        <section className='text-center '>
          <h1 className='text-danger'>History of Kerala</h1>
          <p className='text-dark'>Kerala's modern tourism history is defined by its transition from a relatively unknown destination to a global brand, largely thanks to aggressive marketing by the Kerala Tourism Development Corporation and the adoption of the tagline "God's Own Country" in the 1980s. Historically, the region has been a major trading hub since ancient times, with its rich culture and architecture influenced by diverse groups including Arabs, Chinese, Portuguese, Dutch, and British traders. Today, it is a major contributor to the state's economy. </p>
        </section>



        {/* Hill Station Image Section */}
        <Box
          sx={{
            backgroundImage: 'url("https://static.vecteezy.com/system/resources/previews/068/274/001/non_2x/mountain-landscape-with-wooden-house-in-the-forest-blue-sky-with-clouds-and-green-grass-illustration-vector.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            height: '300px',
            borderRadius: 2,
            mb: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            textAlign: 'center',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.4)', // dark overlay for readability
              borderRadius: 2,
            },
            zIndex: 1,
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <Typography variant="h4">
              {/* 🌄 Escape to the Hills of Kerala */}
            </Typography>
          </Box>
        </Box>

        <section className='text-center'>
          <h1 className='text-success'>Modern tourism development</h1>
          <p className='text-dark'>Early 1980s: Until this time, Kerala was not a major tourist destination, with most tourism centered in northern India.</p>
          <p className='text-dark'>Marketing push: The Kerala Tourism Development Corporation launched aggressive marketing campaigns that significantly boosted the industry.</p>

          <p className='text-dark'>"God's Own Country": In 1989, the iconic tagline "God's Own Country" was created, helping to transform Kerala into a niche holiday destination and a globally recognized brand.</p>

          <p className='text-dark'>Sustainable tourism recognition: In recent years, Kerala has been recognized for its sustainable tourism practices, receiving awards for comprehensive development of tourism and for its online initiatives. </p>

        </section>

        <Box
          sx={{
            backgroundImage: 'url("https://thumbs.dreamstime.com/b/tea-plantation-sunrise-munnar-kerala-india-295802813.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            height: '300px',
            borderRadius: 2,
            mb: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            textAlign: 'center',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.4)', // dark overlay for readability
              borderRadius: 2,
            },
            zIndex: 1,
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <Typography variant="h4">
              {/* 🌄 Escape to the Hills of Kerala */}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            backgroundImage: 'url("https://cdn.dribbble.com/userupload/10059707/file/original-99d158ae07abcd74a2cf9c7430f7d748.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            height: '300px',
            borderRadius: 2,
            mb: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            textAlign: 'center',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.4)', // dark overlay for readability
              borderRadius: 2,
            },
            zIndex: 1,
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <Typography variant="h4">
              {/* 🌄 Escape to the Hills of Kerala */}
            </Typography>
          </Box>
        </Box>

        <section style={{ backgroundColor: 'bisque',marginBottom:'30px' }}>
          <h1 className='text-center text-dark p-5'>Testimony</h1>
          <div className="row">
            <div className="col-12 col-md-6 px-5">
              <h4>Trusted by Travel Lovers</h4>
              <p>Trusted by Travel Lovers.
                <p>
                  Travel is the movement of people between distant geographical locations.

                </p>
                <p>
                  The origin of the word "travel" is most likely lost to history. The term "travel" may originate from the Old French word travail, which means 'work'. According to the Merriam-Webster dictionary, the first known use of the word travel was in the 14th century.

                </p>
                <p>
                  Travel dates back to antiquity where wealthy Greeks and Romans would travel for leisure to their summer homes and villas in cities such as Pompeii and Baiae.[9] While early travel tended to be slower, more dangerous, and more dominated by trade and migration, cultural and technological advances over many years have tended to mean that travel has become easier and more accessible.[10] Humankind has come a long way in transportation since Christopher Columbus sailed to the New World from Spain in 1492, an expedition which took over 10 weeks to arrive at the final destination; to the 21st century when aircraft allows travel from Spain to the United States overnight.</p>

              </p>          </div>
            <div className="col-12 col-md-6">
              <div className="row  mt-4">
                <div className="col-6 col-md-4 mb-4">
                  <img src="https://cdn.siasat.com/wp-content/uploads/2023/01/amala-paul.png" alt="" style={{ width: '400px' }} className="img-fluid rounded"
                  />
                  <p className='text-center text-dark mt-2'>Actress</p>
                  

                </div>





              </div>


              <div className="col-6 col-md-4 mb-4">
                <img src="https://gogeoholidays.wordpress.com/wp-content/uploads/2017/02/rp-group-chairman-dr-ravi-pillai.jpg?w=640" alt="" style={{ width: '400px' }} className="img-fluid rounded"
                />
                <p className='text-center text-dark mt-2'>BusinessMan</p>
              </div>





            </div>

            {/* <div className="row mb-2 mt-5">
              <div className="col-3">
                <img className='w-100' src="https://png.pngtree.com/thumb_back/fh260/background/20250702/pngtree-elegant-korean-woman-in-black-suit-for-professional-instagram-profile-picture-image_17586873.jpg" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://images.lifestyleasia.com/wp-content/uploads/sites/7/2024/02/15114642/Best-kdramas-with-female-CEO-2.jpg" alt="" />
              </div>
             



            </div> */}
          </div>

        </section>


      </Container>





    </>
  )
}

export default Home
