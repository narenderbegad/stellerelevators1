import { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SeoManager } from './components/SeoManager';
import {
  LeadCaptureModal,
  type LeadPreset,
} from './components/LeadCaptureModal';
import { FloatingPartnerDesk } from './components/FloatingPartnerDesk';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { AmcPage } from './pages/AmcPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPreset, setModalPreset] = useState<LeadPreset | undefined>(
    undefined
  );

  const openLeadModal = (preset?: LeadPreset) => {
    setModalPreset(preset);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SeoManager />
      <ScrollManager />
      <Navbar onOpenLeadModal={openLeadModal} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenLeadModal={openLeadModal} />} />
          <Route
            path="/services"
            element={<ServicesPage onOpenLeadModal={openLeadModal} />}
          />
          <Route
            path="/technologies"
            element={<TechnologiesPage onOpenLeadModal={openLeadModal} />}
          />
          <Route path="/amc" element={<AmcPage onOpenLeadModal={openLeadModal} />} />
          <Route
            path="/about"
            element={<AboutPage onOpenLeadModal={openLeadModal} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage onOpenLeadModal={openLeadModal} />} />
        </Routes>
      </main>

      <Footer />
      <FloatingPartnerDesk onOpenLeadModal={openLeadModal} />
      <LeadCaptureModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        preset={modalPreset}
      />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
