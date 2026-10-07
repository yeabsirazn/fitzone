import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Programs from './pages/Programs.jsx'
import Trainers from './pages/Trainers.jsx'
import Pricing from './pages/Pricing.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

// Admin Components
import AdminLayout from './components/admin/AdminLayout.jsx'
import ProtectedRoute from './components/admin/ProtectedRoute.jsx'
import Login from './admin/Login.jsx'
import Dashboard from './admin/Dashboard.jsx'
import AdminPrograms from './admin/Programs.jsx'
import AdminTrainers from './admin/Trainers.jsx'
import AdminMembers from './admin/Members.jsx'
import AdminMessages from './admin/Messages.jsx'
import AdminSettings from './admin/Settings.jsx'

// Wrapper for public pages to include Navbar and Footer
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  const { pathname } = useLocation()

  // Scroll back to the top every time the page (route) changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      {/* Admin Login Route */}
      <Route path="/admin/login" element={<Login />} />

      {/* Admin Protected Routes */}
      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="programs" element={<AdminPrograms />} />
        <Route path="trainers" element={<AdminTrainers />} />
        <Route path="members" element={<AdminMembers />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* Public Routes */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/programs" element={<PublicLayout><Programs /></PublicLayout>} />
      <Route path="/trainers" element={<PublicLayout><Trainers /></PublicLayout>} />
      <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
      {/* Any unknown URL falls back to the Home page */}
      <Route path="*" element={<PublicLayout><Home /></PublicLayout>} />
    </Routes>
  )
}

export default App
