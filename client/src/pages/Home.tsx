import Features from "../componets/home/features"
import Hero from "../componets/home/hero"
import HomeCategories from "../componets/home/homecategories"
import PopularProducts from "../componets/home/popularproducts"

const Home = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Hero />
      <Features />
      <HomeCategories />
      <PopularProducts />
    </div>
  )
}

export default Home
