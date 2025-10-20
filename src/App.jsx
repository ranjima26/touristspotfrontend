
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddSport from './pages/AddSport'
import PageNoteFound from './pages/PageNoteFound'
import SpotCards from './pages/SpotCards'
import History from './pages/History'


function App() {


  return (
    <>
      <Header />
      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/add' element={<AddSport />} />
         <Route path='/spot-cards' element={<SpotCards />} />
         <Route path='/history' element={<History />} />
        <Route path='/*' element={<PageNoteFound />} />

      </Routes>
      <Footer />
    </>
  )
}

export default App
