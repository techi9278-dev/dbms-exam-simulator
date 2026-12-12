import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { StoreProvider } from './lib/store';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import ExamCenter from './pages/ExamCenter';
import ExamRun from './pages/ExamRun';
import Practice from './pages/Practice';
import Results from './pages/Results';
import Study from './pages/Study';
import Bank from './pages/Bank';
import { Mistakes, Bookmarks } from './pages/Review';
import Revision from './pages/Revision';
import About from './pages/About';

export default function App() {
  return (
    <StoreProvider>
      {/* HashRouter keeps every page refresh-safe on GitHub Pages (no server rewrites needed). */}
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/exam-center" element={<ExamCenter />} />
            <Route path="/exam" element={<ExamRun />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/results" element={<Results />} />
            <Route path="/results/:id" element={<Results />} />
            <Route path="/study" element={<Study />} />
            <Route path="/bank" element={<Bank />} />
            <Route path="/mistakes" element={<Mistakes />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/revision" element={<Revision />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </StoreProvider>
  );
}
