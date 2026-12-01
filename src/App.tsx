import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';

// Pages
import { HomePage } from './pages/HomePage.tsx';
import { FindDonorsPage } from './pages/FindDonorsPage.tsx';
import { BecomeDonorPage } from './pages/BecomeDonorPage.tsx';
import { RequestBloodPage } from './pages/RequestBloodPage.tsx';
import { TrackRequestPage } from './pages/TrackRequestPage.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import { RegisterPage } from './pages/RegisterPage.tsx';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage.tsx';
import { DonorDashboardPage } from './pages/DonorDashboardPage.tsx';
import { RequesterDashboardPage } from './pages/RequesterDashboardPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import { AboutUsPage } from './pages/AboutUsPage.tsx';
import { EmergencyGuidancePage } from './pages/EmergencyGuidancePage.tsx';
import { ContactUsPage } from './pages/ContactUsPage.tsx';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage.tsx';
import { TermsPage } from './pages/TermsPage.tsx';

function MainApp() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [pageParams, setPageParams] = useState<any>(null);

  const navigate = (page: string, params: any = null) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'find-donors':
        return <FindDonorsPage initialParams={pageParams} onNavigate={navigate} />;
      case 'become-donor':
        return <BecomeDonorPage onNavigate={navigate} />;
      case 'request-blood':
        return <RequestBloodPage onNavigate={navigate} />;
      case 'track-request':
        return <TrackRequestPage initialCode={pageParams?.trackingCode} onNavigate={navigate} />;
      case 'login':
        return <LoginPage onNavigate={navigate} />;
      case 'register':
        return <RegisterPage onNavigate={navigate} />;
      case 'forgot-password':
        return <ForgotPasswordPage onNavigate={navigate} />;
      case 'donor-dashboard':
        return <DonorDashboardPage onNavigate={navigate} />;
      case 'requester-dashboard':
        return <RequesterDashboardPage onNavigate={navigate} />;
      case 'admin-dashboard':
        return <AdminDashboardPage onNavigate={navigate} />;
      case 'about':
        return <AboutUsPage onNavigate={navigate} />;
      case 'emergency-guidance':
        return <EmergencyGuidancePage onNavigate={navigate} />;
      case 'contact':
        return <ContactUsPage />;
      case 'privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case 'terms':
        return <TermsPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-200">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1 w-full">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
