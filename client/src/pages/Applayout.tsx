import { Outlet } from 'react-router-dom'
import Banner from '../componets/Banner'
import Navbar from '../componets/navbar'
import Footer from '../componets/footer'
import CartSidebar from '../componets/cartsidebar'

const AppLayout = () => {
  return (
    <>
      <Banner />
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <CartSidebar />
    </>
  )
}

export default AppLayout