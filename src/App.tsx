/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Question from './components/Question';
import Habits from './components/Habits';
import Book from './components/Book';
import About from './components/About';
import Reflections from './components/Reflections';
import Social from './components/Social';
import Footer from './components/Footer';
import EssayPage from './components/EssayPage';
import { getCurrentPath, onLocationChange } from './navigation';

export default function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath());

  useEffect(() => {
    const cleanup = onLocationChange((path) => {
      setCurrentPath(path);
      window.scrollTo(0, 0);
    });
    return cleanup;
  }, []);

  const normalizedPath = currentPath.length > 1 ? currentPath.replace(/\/+$/, '') : currentPath;

  // Route matching: /ensaios/[slug]
  if (normalizedPath.startsWith('/ensaios/')) {
    const slug = normalizedPath.replace(/^\/ensaios\//, '');
    return <EssayPage slug={slug} />;
  }

  if (normalizedPath === '/ensaios') {
    return <EssayPage slug="" />;
  }

  // Home Page
  return (
    <div className="bg-cream-50 font-sans min-h-screen text-charcoal-900 selection:bg-bronze-500/30 selection:text-cream-50 overflow-x-hidden antialiased">
      {/* Editorial Floating Header */}
      <Header />

      <main>
        {/* Fullscreen Hero Splash with Portrait & Mission statement */}
        <Hero />

        {/* Quiet contemplate opening question with high-contrast pause */}
        <Question />

        {/* Cognitive Habitudes card board for reader self-identification */}
        <Habits />

        {/* Full Book Mockup & benefit chapter analysis */}
        <Book />

        {/* High-end Storytelling Biography about Allan's values */}
        <About />

        {/* The Expandable "Só Percebi Depois" Philosophical Journal */}
        <Reflections />

        {/* Social connections and podcast/YT upcoming placeholders */}
        <Social />
      </main>

      {/* Minimal premium contact footer */}
      <Footer />
    </div>
  );
}

