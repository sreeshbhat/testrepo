import React from 'react';
import { Home, BarChart3, History, LogOut, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './hooks.jsx';

const Sidebar = ({ isOpen = false, setIsOpen = () => {} }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', icon: Home, path: '/dashboard' },
    { label: 'Analyzer', icon: BarChart3, path: '/analyzer' },
    { label: 'History', icon: History, path: '/history' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 glass p-2 rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-64 glass rounded-r-2xl p-6 transition-transform md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="pt-12 md:pt-0">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="gradient-text text-2xl font-bold">InsightFusion</h1>
            <p className="text-slate-400 text-xs mt-1">AI Document Analyzer</p>
          </div>

          {/* User Info */}
          {user && (
            <div className="mb-8 p-4 bg-slate-700/30 rounded-lg">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-2 mb-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-700/50 transition"
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/20 transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
