import CategoryCircles from '../components/home/CategoryCircles'
import CollectionRow from '../components/home/CollectionRow'
import HeroCarousel from '../components/home/HeroCarousel'
import PromoBanners from '../components/home/PromoBanners'
import ServiceBenefits from '../components/common/ServiceBenefits'
import { SAREES } from '../data/sarees'
import './home.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroCarousel />
      <CategoryCircles />
      <PromoBanners />
      <CollectionRow products={SAREES.slice(0, 5)} />
      <ServiceBenefits />
    </div>
  )
}
