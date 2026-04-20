import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import PythonBasicsPage from '@/pages/PythonBasicsPage';
import NumpyPage from '@/pages/NumpyPage';
import PandasPage from '@/pages/PandasPage';
import MatplotlibPage from '@/pages/MatplotlibPage';
import AdvancedAnalyticsPage from '@/pages/AdvancedAnalyticsPage';
import MLBasicsPage from '@/pages/MLBasicsPage';
import AdvancedVizPage from '@/pages/AdvancedVizPage';
import ComprehensivePage from '@/pages/ComprehensivePage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/python-basics" element={<PythonBasicsPage />} />
        <Route path="/numpy" element={<NumpyPage />} />
        <Route path="/pandas" element={<PandasPage />} />
        <Route path="/matplotlib" element={<MatplotlibPage />} />
        <Route path="/advanced-analytics" element={<AdvancedAnalyticsPage />} />
        <Route path="/ml-basics" element={<MLBasicsPage />} />
        <Route path="/advanced-viz" element={<AdvancedVizPage />} />
        <Route path="/comprehensive" element={<ComprehensivePage />} />
      </Routes>
    </Router>
  );
}
