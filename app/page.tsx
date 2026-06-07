'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/ui/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

// Dynamic import — cursor requires browser APIs
const LiquidCursor = dynamic(() => import('@/components/ui/LiquidCursor'), { ssr: false });

export default function Home() {
  return (
    <main style={{ position: 'relative', background: 'var(--bg-dark)', minHeight: '100vh' }}>
      {/* Snake cursor */}
      <LiquidCursor />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
