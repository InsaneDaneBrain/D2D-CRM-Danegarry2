import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { LeadProvider } from './context/LeadContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';
import PipelineView from './pages/PipelineView';
import AddLead from './pages/AddLead';

function App() {
  return (
    <Router>
      <LeadProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/pipeline" element={<PipelineView />} />
            <Route path="/add" element={<AddLead />} />
          </Routes>
        </Layout>
        <Toaster position="top-right" richColors />
      </LeadProvider>
    </Router>
  );
}

export default App;
