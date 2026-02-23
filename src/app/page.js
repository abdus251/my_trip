import Banner from './components/Banner'
import SpecialOffer from './components/SpecialOffer'
import TrendingActivity from './components/TrendingActivity'
import Adventure from './components/Adventure'
import PopularDes from './components/PopularDes'
import Testimonials from './components/Testimonials'
import AllinOne from './components/AllinOne'
import Inspiration from './components/Inspiration'
import Recommended from './components/Recommended'

export default function Home() {
  return (
    <div>
      <Banner />
      <SpecialOffer />
      <TrendingActivity />
      <Adventure />
      <PopularDes />
      <Testimonials />
      <Recommended />
      <AllinOne />
      <Inspiration />
    </div>
  )
}
