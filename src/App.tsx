import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { VisitorProvider } from './context/VisitorContext';
import { CustomCursor } from './components/common/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { VisitorRoute } from './components/common/VisitorRoute';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { WelcomeEntryPage } from './pages/WelcomeEntryPage';
import { DashboardLayout } from './pages/dashboard/DashboardLayout';
import { DashboardOverview } from './pages/dashboard/DashboardOverview';
import { ProfilePage } from './pages/dashboard/ProfilePage';
import { WorkspacePage } from './pages/dashboard/WorkspacePage';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <VisitorProvider>
          <CustomCursor />
          <div className="flex min-h-screen flex-col bg-[#03050d] text-slate-100">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />

                <Route path="/enter" element={<WelcomeEntryPage />} />
                <Route path="/login" element={<Navigate to="/enter" replace />} />
                <Route path="/register" element={<Navigate to="/enter" replace />} />

                <Route
                  path="/dashboard"
                  element={
                    <VisitorRoute>
                      <DashboardLayout />
                    </VisitorRoute>
                  }
                >
                  <Route index element={<DashboardOverview />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="workspace" element={<WorkspacePage />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </VisitorProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
