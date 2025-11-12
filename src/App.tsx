import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './components/pages/HomePage';
import { LoginPage } from './components/pages/LoginPage';
import { RegisterPage } from './components/pages/RegisterPage';
import { JobSearchPage } from './components/pages/JobSearchPage';
import { JobDetailPage } from './components/pages/JobDetailPage';
import { MyApplicationsPage } from './components/pages/MyApplicationsPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { PostJobPage } from './components/pages/PostJobPage';
import { ManageApplicationsPage } from './components/pages/ManageApplicationsPage';
import { ReportEmployerPage } from './components/pages/ReportEmployerPage';
import { AdminReportsPage } from './components/pages/AdminReportsPage';
import { ArticlesPage } from './components/pages/ArticlesPage';
import { ArticleDetailPage } from './components/pages/ArticleDetailPage';
import { NotificationsPage } from './components/pages/NotificationsPage';
import { AdminArticlesPage } from './components/pages/AdminArticlesPage';
import { SubmitArticlePage } from './components/pages/SubmitArticlePage';
import { EventsPage } from './components/pages/EventsPage';
import { EventDetailPage } from './components/pages/EventDetailPage';
import { ManageEventsPage } from './components/pages/ManageEventsPage';
import { AdminEventsPage } from './components/pages/AdminEventsPage';
import { AdminVerificationPage } from './components/pages/AdminVerificationPage';
import { ManageJobsPage } from './components/pages/ManageJobsPage';
import { Toaster } from './components/ui/sonner';

export type UserRole = 'jobseeker' | 'employer' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
        <Header user={user} onLogout={handleLogout} />
        <Toaster position="top-right" />
        
        <Routes>
          <Route path="/" element={<HomePage user={user} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/jobs" element={<JobSearchPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage user={user} />} />
          <Route path="/my-applications" element={user?.role === 'jobseeker' ? <MyApplicationsPage /> : <Navigate to="/" />} />
          <Route path="/profile" element={user ? <ProfilePage user={user} /> : <Navigate to="/login" />} />
          <Route path="/post-job" element={user?.role === 'employer' ? <PostJobPage /> : <Navigate to="/" />} />
          <Route path="/manage-jobs" element={user?.role === 'employer' ? <ManageJobsPage /> : <Navigate to="/" />} />
          <Route path="/manage-applications" element={user?.role === 'employer' ? <ManageApplicationsPage /> : <Navigate to="/" />} />
          <Route path="/report-employer" element={user?.role === 'jobseeker' ? <ReportEmployerPage /> : <Navigate to="/" />} />
          <Route path="/admin/reports" element={user?.role === 'admin' ? <AdminReportsPage /> : <Navigate to="/" />} />
          <Route path="/admin/articles" element={user?.role === 'admin' ? <AdminArticlesPage /> : <Navigate to="/" />} />
          <Route path="/admin/events" element={user?.role === 'admin' ? <AdminEventsPage /> : <Navigate to="/" />} />
          <Route path="/admin/verification" element={user?.role === 'admin' ? <AdminVerificationPage /> : <Navigate to="/" />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
          <Route path="/submit-article" element={user?.role === 'employer' ? <SubmitArticlePage /> : <Navigate to="/" />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/manage-events" element={user?.role === 'employer' ? <ManageEventsPage /> : <Navigate to="/" />} />
          <Route path="/notifications" element={user ? <NotificationsPage user={user} /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
