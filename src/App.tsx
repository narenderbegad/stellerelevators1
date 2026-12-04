import { useState, useEffect, lazy, Suspense } from 'react';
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

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const TechnologiesPage = lazy(() =>
  import('./pages/TechnologiesPage').then((m) => ({ default: m.TechnologiesPage }))
);
const AmcPage = lazy(() =>
  import('./pages/AmcPage').then((m) => ({ default: m.AmcPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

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

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-[#050A12] text-slate-300">
      <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-[#DFC589]">
        <span className="h-2 w-2 rounded-full bg-[#DFC589] animate-ping" />
        Loading Engineering View...
      </div>
    </div>
  );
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
        <Suspense fallback={<PageFallback />}>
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
        </Suspense>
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
