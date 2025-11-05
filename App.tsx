
import React from 'react';
import Header from './components/Header';
import Section from './components/Section';
import Timeline from './components/Timeline';
import ComparisonTable from './components/ComparisonTable';
import Footer from './components/Footer';
import { REPORT_TITLE, AUTHOR_NAME, SECTIONS, INTRO_CONTENT, JOSEON_CONTENT, MODERN_CONTENT, SOLUTION_CONTENT, CONCLUSION_CONTENT } from './constants';

const App: React.FC = () => {
  const sectionRefs = React.useRef<Record<string, HTMLElement | null>>({});

  const scrollToSection = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      <Header title={REPORT_TITLE} navItems={SECTIONS} onNavClick={scrollToSection} />

      <main className="pt-24">
        {/* Hero Section */}
        <div id="home" ref={el => sectionRefs.current['home'] = el} className="text-center py-20 md:py-32 bg-white">
            <div className="max-w-4xl mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
                    {REPORT_TITLE}
                </h1>
                <p className="mt-6 text-lg md:text-xl text-slate-600">
                    {AUTHOR_NAME}
                </p>
            </div>
        </div>

        <Section 
          id={SECTIONS[0].id} 
          title={SECTIONS[0].label}
          ref={el => sectionRefs.current[SECTIONS[0].id] = el}
        >
          <p className="text-lg leading-relaxed text-slate-700">
            {INTRO_CONTENT}
          </p>
        </Section>

        <Section 
          id={SECTIONS[1].id} 
          title={SECTIONS[1].label}
          ref={el => sectionRefs.current[SECTIONS[1].id] = el}
          className="bg-white"
        >
          <p className="text-lg leading-relaxed text-slate-700 mb-12">
            {JOSEON_CONTENT}
          </p>
          <Timeline />
        </Section>

        <Section 
          id={SECTIONS[2].id} 
          title={SECTIONS[2].label}
          ref={el => sectionRefs.current[SECTIONS[2].id] = el}
        >
          <p className="text-lg leading-relaxed text-slate-700 mb-12">
            {MODERN_CONTENT}
          </p>
          <ComparisonTable />
        </Section>

        <Section 
          id={SECTIONS[3].id} 
          title={SECTIONS[3].label}
          ref={el => sectionRefs.current[SECTIONS[3].id] = el}
          className="bg-white"
        >
          <p className="text-lg leading-relaxed text-slate-700">
            {SOLUTION_CONTENT}
          </p>
        </Section>

        <Section 
          id={SECTIONS[4].id} 
          title={SECTIONS[4].label}
          ref={el => sectionRefs.current[SECTIONS[4].id] = el}
        >
          <p className="text-lg leading-relaxed text-slate-700">
            {CONCLUSION_CONTENT}
          </p>
        </Section>
      </main>

      <Footer author={AUTHOR_NAME} />
    </div>
  );
};

export default App;
