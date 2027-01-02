import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import RequireClient from './components/layout/AcademyShell';
import { DataGate } from './components/ui/DataState';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const BrokerPartners = lazy(() => import('./pages/BrokerPartners'));
const Learning = lazy(() => import('./pages/Learning'));
const Ebook = lazy(() => import('./pages/Ebook'));
const PartnerWithUs = lazy(() => import('./pages/PartnerWithUs'));
const HowToSell = lazy(() => import('./pages/HowToSell'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const About = lazy(() => import('./pages/About'));
const Book = lazy(() => import('./pages/Book'));
const Legal = lazy(() => import('./pages/Legal'));
const Admin = lazy(() => import('./pages/Admin'));
const Account = lazy(() => import('./pages/Account'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Open to everyone: the landing page, sign-up and sign-in, the legal pages and the owner's admin page. */}
        <Route index element={<Home />} />
        <Route path="account" element={<DataGate><Account /></DataGate>} />
        <Route path="privacy" element={<DataGate><Legal page="privacy" /></DataGate>} />
        <Route path="terms" element={<DataGate><Legal page="terms" /></DataGate>} />
        <Route path="risk-disclosure" element={<DataGate><Legal page="risk" /></DataGate>} />
        <Route path="cookies" element={<DataGate><Legal page="cookies" /></DataGate>} />
        <Route path="admin" element={<Admin />} />
        <Route path="broker-match" element={<Navigate to="/" replace />} />
        <Route path="learn2trade" element={<Navigate to="/learning/start-here" replace />} />
        <Route path="regulation" element={<Navigate to="/learning" replace />} />
        <Route path="book/test" element={<Book testMode />} />

        {/* Every other tab opens after registration. */}
        <Route element={<RequireClient />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="partners" element={<DataGate><BrokerPartners /></DataGate>} />
          <Route path="partner-with-us" element={<PartnerWithUs />} />
          <Route path="learning" element={<Navigate to="/learning/start-here" replace />} />
          <Route path="learning/:section/:item?" element={<DataGate><Learning /></DataGate>} />
          <Route path="learning/ebooks/:bookId/:page?" element={<Ebook />} />
          <Route path="how2sell" element={<HowToSell />} />
          <Route path="about" element={<DataGate><About /></DataGate>} />
          <Route path="book" element={<DataGate testFormLink><Book /></DataGate>} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
