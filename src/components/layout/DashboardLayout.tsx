import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import Footer from './Footer'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen w-full bg-[#F5F8FF] flex flex-col overflow-x-hidden">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 w-full flex flex-col lg:ml-64">
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main className="flex-1 w-full p-6">
            <Outlet />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  )
}
