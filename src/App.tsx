import {useEffect, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {Header} from './components/Header';
import {InteractiveStory} from './components/InteractiveStory';
import {EtiquetteQuiz} from './components/EtiquetteQuiz';
import {EnglishExpressions} from './components/EnglishExpressions';
import {
  ChangsalDivider,
  HanokLatticeCorner,
  ResilientImage,
  ScholarSeal,
} from './components/KoreanPattern';
import {HERO_MEDIA} from './data/culturalContent';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  useEffect(() => {
    const sectionIds = ['overview', 'story', 'quiz', 'expressions'];
    const handleScroll = () => {
      const scrollOffset = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const element = document.getElementById(sectionIds[i]);
        if (element && element.offsetTop <= scrollOffset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1F1C18] pb-[64px] md:pb-0">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Hero Overview */}
        <section
          id="overview"
          className="py-12 sm:py-20 lg:py-24"
          aria-labelledby="hero-heading"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-[#787268] mb-4">
                  <span>Cultural Field Guide</span>
                  <span aria-hidden="true">·</span>
                  <span>International Students &amp; Visitors</span>
                </div>

                <h1
                  id="hero-heading"
                  className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1F1C18] leading-[1.08] tracking-tight text-balance"
                >
                  Beyond the Glass: Korean Drinking Etiquette
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#57524A] leading-relaxed max-w-xl">
                  Discover why turning your head gently away when drinking in front of an elder is one of Korea’s warmest gestures of Confucian respect—and learn the cultural language behind it.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('story')}
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg bg-[#265347] hover:bg-[#1D4037] text-[#FCFBF8] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347]"
                  >
                    Begin the Story
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('expressions')}
                    className="min-h-[48px] inline-flex items-center px-5 py-3 text-sm font-medium rounded-lg border border-[#D6CFC2] bg-[#FCFBF8] hover:bg-[#EFECE4] text-[#1F1C18] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347]"
                  >
                    Learn 3 Expressions
                  </button>
                </div>

                <ChangsalDivider className="mt-10 mb-6" />

                <dl className="grid grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <dt className="text-xs text-[#787268]">Interactive Story</dt>
                    <dd className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1C18] mt-0.5 tabular-nums">
                      4 Chapters
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#787268]">Knowledge Check</dt>
                    <dd className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1C18] mt-0.5 tabular-nums">
                      5 Questions
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#787268]">English Fluency</dt>
                    <dd className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1C18] mt-0.5 tabular-nums">
                      3 Phrases
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Visual Frame */}
              <div className="lg:col-span-6 flex flex-col">
                <figure className="relative bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-3 sm:p-4 flex flex-col h-full">
                  <div className="relative overflow-hidden rounded-lg bg-[#EFECE4] aspect-[16/10] lg:aspect-auto lg:flex-1">
                    <ResilientImage
                      src={HERO_MEDIA.src}
                      alt={HERO_MEDIA.alt}
                      titleFallback="Korean Celadon Cups & Lattice Light"
                      className="w-full h-full object-cover"
                    />
                    <HanokLatticeCorner className="absolute bottom-3 right-3 rotate-180 text-[#FCFBF8]/65 pointer-events-none" />
                  </div>
                  <figcaption className="mt-3 px-1 text-xs font-serif italic text-[#57524A]">
                    {HERO_MEDIA.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <InteractiveStory />
        <EtiquetteQuiz />
        <EnglishExpressions />
      </main>

      <footer className="border-t border-[#E2DDD3] bg-[#EFECE4]/60 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <ScholarSeal />
            <div>
              <p className="font-serif text-lg font-semibold text-[#1F1C18]">
                Beyond the Glass: Korean Drinking Etiquette
              </p>
              <p className="text-xs text-[#57524A] mt-0.5">
                Designed for international students and cultural travelers learning Korean table traditions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-[#57524A]">
            <button
              type="button"
              onClick={() => scrollToSection('story')}
              className="hover:text-[#1F1C18] transition-colors cursor-pointer whitespace-nowrap"
            >
              Story
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('quiz')}
              className="hover:text-[#1F1C18] transition-colors cursor-pointer whitespace-nowrap"
            >
              Quiz
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('expressions')}
              className="hover:text-[#1F1C18] transition-colors cursor-pointer whitespace-nowrap"
            >
              Expressions
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
