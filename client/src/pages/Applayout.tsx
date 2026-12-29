import { Outlet } from 'react-router-dom'
import Banner from '../componets/Banner'
import Navbar from '../componets/navbar'

const AppLayout = () => {
  return (
    <>
      <Banner />
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <p>Footer</p>
      <p>CartSidebar</p>
    </>
  )
}

export default AppLayout