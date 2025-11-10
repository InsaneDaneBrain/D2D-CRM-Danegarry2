import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LeadProvider, useLeads } from './context/LeadContext';
import MapView from './pages/MapView';
import PipelineView from './pages/PipelineView';
import AddLead from './pages/AddLead';

function DemoModeBanner() {
  const { usingMockData } = useLeads();
  
  if (!usingMockData) return null;
  
  return (
    <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm text-yellow-800">
          <span className="font-semibold">Demo Mode:</span> Using sample data. Configure Firebase credentials in .env to enable real data storage.{' '}
          <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-900">
            Setup Firebase
          </a>
        </p>
      </div>
    </div>
  );
}

function Navigation() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-800">D2D CRM</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Map
            </Link>
            <Link
              to="/pipeline"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/pipeline') ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Pipeline
            </Link>
            <Link
              to="/add"
              className="px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 transition-colors"
            >
              + Add Lead
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <LeadProvider>
        <div className="min-h-screen bg-gray-50">
          <DemoModeBanner />
          <Navigation />
          <main className="max-w-7xl mx-auto px-4 py-6">
            <Routes>
              <Route path="/" element={<MapView />} />
              <Route path="/pipeline" element={<PipelineView />} />
              <Route path="/add" element={<AddLead />} />
            </Routes>
          </main>
        </div>
      </LeadProvider>
    </Router>
  );
}

export default App;
