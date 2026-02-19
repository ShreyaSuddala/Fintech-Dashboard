
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Accounts from './pages/Accounts';
import Settings from './pages/Settings';
import CommandCenter from './pages/CommandCenter';
import TimelineReplay from './pages/TimelineReplay';
import SpikesTrends from './pages/SpikesTrends';
import Cases from './pages/Cases';
import ModelsRules from './pages/ModelsRules';
import AuditLog from './pages/AuditLog';
import FraudPatterns from './pages/FraudPatterns';
import SimpleGeoView from './pages/SimpleGeoView';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<CommandCenter />} />
          <Route path="/command-center" element={<CommandCenter />} />
          <Route path="/fraud-patterns" element={<FraudPatterns />} />
          <Route path="/simple-geo-view" element={<SimpleGeoView />} />
          <Route path="/timeline" element={<TimelineReplay />} />
          <Route path="/spikes" element={<SpikesTrends />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/models" element={<ModelsRules />} />
          <Route path="/audit" element={<AuditLog />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
