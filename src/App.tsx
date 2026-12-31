import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { BootLoader } from './components/ui/BootLoader';
import { HomePage } from './pages/HomePage';
import { ProjectCaseStudy } from './pages/ProjectCaseStudy';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BootLoader />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<ProjectCaseStudy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
