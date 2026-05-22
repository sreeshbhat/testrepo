import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth-context';
import { useAuth } from './hooks';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import Dashboard from './Dashboard';
import Sidebar from './Sidebar';
import UploadComponent from './UploadComponent';
import AnalysisViewer from './AnalysisViewer';
import { analyzerService } from './api-service';
import './globals.css';

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

function Shell({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen md:flex">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <main className="flex-1 p-6 md:p-8 md:ml-0">
        {children}
      </main>
    </div>
  );
}

function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    analyzerService.getDashboardStats()
      .then(({ data }) => setStats(data.data))
      .catch(() => setStats(null));
  }, []);

  return <Dashboard stats={stats} />;
}

function AnalyzerPage() {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleUpload = async (file) => {
    setLoading(true);
    try {
      const { data } = await analyzerService.uploadFile(file);
      // Backend returns { success, data, message }
      if (data && data.success !== false) {
        setAnalysis(data.data);
      }
    } finally {
      setLoading(false);
    }
  };

  // Show result if available
  if (analysis) {
    return <AnalysisViewer analysis={analysis} onBack={() => setAnalysis(null)} onDelete={() => setAnalysis(null)} />;
  }

  return <UploadComponent onUpload={handleUpload} loading={loading} />;
}


function HistoryPage() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    analyzerService.getHistory()
      .then(({ data }) => setItems(data.data || []))
      .catch(() => setItems([]));
  }, []);

  if (selected) {
    return <AnalysisViewer analysis={selected} onBack={() => setSelected(null)} onDelete={() => setSelected(null)} />;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">History</h2>
      {items.length === 0 ? (
        <p className="text-slate-400">No analyses yet.</p>
      ) : (
        items.map((item) => (
          <button
            key={item._id}
            onClick={() => setSelected(item)}
            className="glass block w-full p-4 text-left hover:border-blue-400"
          >
            <p className="font-semibold">{item.fileName}</p>
            <p className="text-sm text-slate-400">{item.fileType} - {item.confidenceScore}%</p>
          </button>
        ))
      )}
    </div>
  );
}

function App() {
  const { token } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Shell><DashboardPage /></Shell>
            </ProtectedRoute>
          }
        />
        <Route path="/analyzer" element={<ProtectedRoute><Shell><AnalyzerPage /></Shell></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><Shell><HistoryPage /></Shell></ProtectedRoute>} />
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
