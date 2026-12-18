import { useState } from 'react';
import { CHAPTERS, ChapterInfo } from './data/gitaData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ChaptersSection } from './components/ChaptersSection';
import { TeachingsSection } from './components/TeachingsSection';
import { DailyShlokaSection } from './components/DailyShlokaSection';
import { QuoteSection } from './components/QuoteSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { ChapterModal } from './components/ChapterModal';

export default function App() {
  const [selectedChapter, setSelectedChapter] = useState<ChapterInfo | null>(
    null
  );

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EB] text-[#2A1A10]">
      <Navbar onReadGita={() => scrollToSection('#chapters')} />

      <main className="flex-1">
        <HeroSection
          onExplore={() => scrollToSection('#chapters')}
          onDiscover={() => scrollToSection('#about')}
        />
        <AboutSection />
        <ChaptersSection
          onSelectChapter={(chapter) => setSelectedChapter(chapter)}
        />
        <TeachingsSection />
        <DailyShlokaSection />
        <QuoteSection />
        <CtaSection onStartReading={() => setSelectedChapter(CHAPTERS[0])} />
      </main>

      <Footer />

      <ChapterModal
        chapter={selectedChapter}
        onClose={() => setSelectedChapter(null)}
        onSelectChapter={(chapter) => setSelectedChapter(chapter)}
      />
    </div>
  );
}
