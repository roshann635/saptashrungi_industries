import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Grid3X3, FolderOpen,
  MessageSquare, Quote, Settings, ExternalLink,
  LogOut, Menu, X, Shield, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { name: 'Products', path: '/admin/products', icon: Package },
  { name: 'Categories', path: '/admin/categories', icon: Grid3X3 },
  { name: 'Projects', path: '/admin/projects', icon: FolderOpen },
  { name: 'Enquiries', path: '/admin/enquiries', icon: MessageSquare },
  { name: 'Testimonials', path: '/admin/testimonials', icon: Quote },
  { name: 'Site Settings', path: '/admin/settings', icon: Settings },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-charcoal/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-forest-dark text-white z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        {/* Brand Area */}
        <div className="p-6 border-b border-forest flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-wood-light" />
            <div>
              <span className="font-heading font-bold text-lg text-white block">
                SF ADMIN
              </span>
              <span className="text-[10px] text-wood-light uppercase tracking-wider block">
                Saptashrungi Management
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-wood text-white shadow-md font-bold'
                      : 'text-white/70 hover:bg-forest hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-forest space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2 text-xs font-medium text-white/70 hover:text-white rounded-lg hover:bg-forest transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" /> View Live Website
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-red-300 hover:text-red-200 rounded-lg hover:bg-red-950/40 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 min-w-0 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-beige px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-ivory"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-muted uppercase tracking-wider hidden sm:block">
              Saptashrungi Industries Operations Control
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="block text-xs font-bold text-forest-dark">
                {user?.name || 'Administrator'}
              </span>
              <span className="block text-[10px] text-muted">
                {user?.role === 'admin' ? 'Super Administrator' : 'Manager'}
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center font-bold text-xs">
              {(user?.name || 'A')[0].toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
