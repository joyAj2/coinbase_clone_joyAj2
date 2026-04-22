import { Route, Routes } from 'react-router-dom'
import BackToTop from './components/common/BackToTop'
import DemoBanner from './components/DemoBanner'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AssetDetail from './pages/AssetDetail'
import Explore from './pages/Explore'
import Home from './pages/Home'
import Learn from './pages/Learn'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'

function App() {
  return (
    <div className="min-h-screen bg-white text-[#0a0b0d]">
      <DemoBanner />
      <Navbar />
      <main className="min-w-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/asset/:id" element={<AssetDetail />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<SignIn />} />
          <Route path="/register" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
