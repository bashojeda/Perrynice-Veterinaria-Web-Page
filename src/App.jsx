import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Products from '@/components/Products';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Perrynice Clínica Veterinaria - Cuidado y Amor para tu Mascota</title>
        <meta name="description" content="Ofrecemos servicios veterinarios de alta calidad con un equipo apasionado por el bienestar animal. ¡Agenda tu cita hoy!" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </Helmet>
      
      <div className="relative overflow-hidden">
        <div className="absolute top-0 -left-16 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

        <main className="relative z-10">
          <Header />
          <Hero />
          <Services />
          <About />
          <Contact />
          <Footer />
          <Products />
        </main>
      </div>
    </div>
  );
}

export default App;