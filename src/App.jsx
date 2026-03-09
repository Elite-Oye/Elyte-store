import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ElyteStore from '../components/Elytestore'
import GymTemplate from '../components/Gymtemplate'
import LogisticsTemplate from '../components/Logisticstemplate'
import RestaurantTemplate from '../components/Restauranttemplate'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ElyteStore />} />
        <Route path="/restaurant" element={<RestaurantTemplate />} />
        <Route path="/gym" element={<GymTemplate />} />
        <Route path="/logistics" element={<LogisticsTemplate />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App