import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, Kanban, Plus, User, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useLeads } from '../context/LeadContext';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { usingMockData } = useLeads();
  const { currentUser, signOut, usingMockAuth } = useAuth();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/map', icon: Map, label: 'Map' },
    { path: '/pipeline', icon: Kanban, label: 'Pipeline' },
  ];

  const handleSignOut = async () => {
    if (usingMockAuth) {
      toast.info('Demo mode - sign out disabled');
      return;
    }
    
    try {
      await signOut();
      toast.success('Signed out successfully');
      navigate('/login');
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Failed to sign out');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white flex flex-col shadow-xl"
      >
        {/* Logo */}
        <div className="p-6 border-b border-blue-500/30">
          <h1 className="text-2xl font-bold">D2D CRM</h1>
          <p className="text-blue-100 text-sm mt-1">Sales Simplified</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'text-blue-50 hover:bg-blue-500/30'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
          
          <Link
            to="/add"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-all shadow-lg mt-4"
          >
            <Plus size={20} />
            <span className="font-medium">Add Lead</span>
          </Link>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-blue-500/30">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-500/20">
            <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center">
              {currentUser?.photoURL ? (
                <img src={currentUser.photoURL} alt={currentUser.displayName} className="w-full h-full rounded-full object-cover" />
              ) : (
                <User size={20} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{currentUser?.displayName || 'User'}</p>
              <p className="text-xs text-blue-100 truncate">{currentUser?.email}</p>
            </div>
          </div>
          
          <div className="mt-2 flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 transition-colors text-sm">
              <Settings size={16} />
              Settings
            </button>
            <button 
              onClick={handleSignOut}
              className="flex items-center justify-center px-3 py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Demo Mode Banner */}
        {usingMockData && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-amber-50 border-b border-amber-200 px-6 py-3"
          >
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                <p className="text-sm text-amber-800">
                  <span className="font-semibold">Demo Mode:</span> Using sample data. Configure Firebase credentials in .env to enable real data storage.
                </p>
              </div>
              <a
                href="https://console.firebase.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-amber-700 hover:text-amber-900 font-medium underline"
              >
                Setup Firebase
              </a>
            </div>
          </motion.div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
