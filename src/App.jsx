import { useState } from 'react';
import Box from '@mui/material/Box';
import Header from './components/Header';
import Hero from './components/Hero';
import Powers from './components/Powers';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Documents from './components/Documents';
import About from './components/About';
import Faq from './components/Faq';
import Quote from './components/Quote';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  // Service picked from a "Consultar" card, preselected in the appointment form.
  const [service, setService] = useState('');

  return (
    <Box sx={{ bgcolor: 'background.default', color: 'text.primary', minHeight: '100vh' }}>
      <Header />
      <main>
        <Hero />
        <Powers />
        <Services onSelect={setService} />
        <HowItWorks />
        <Documents />
        <About />
        <Faq />
        <Quote />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer />
      <WhatsAppButton />
    </Box>
  );
}
