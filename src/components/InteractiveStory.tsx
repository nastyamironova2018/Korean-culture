import {useState} from 'react';
import {ChevronLeft, ChevronRight, Eye, Hand, RotateCw} from 'lucide-react';
import {POSTURE_OPTIONS, STORY_CHAPTERS} from '../data/culturalContent';
import {HanokLatticeCorner, ResilientImage} from './KoreanPattern';

function PostureSimulator() {
  const [mode, setMode] = useState<'turned' | 'direct'>('turned');
  const activeOption = POSTURE_OPTIONS[mode];
  const isTurned = mode === 'turned';

  return (
    <div className="bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-5 sm:p-6 flex flex-col justify-between h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#E2DDD3]">
        <div>
          <p className="text-xs font-mono text-[#787268] tracking-wide">
            Interactive Posture Diagram
          </p>
          <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1C18] mt-1">
            Table Orientation &amp; Gaze
          </h4>
        </div>

        <div
          className="inline-flex p-1 bg-[#EFECE4] border border-[#E2DDD3] rounded-lg self-start sm:self-auto"
          role="tablist"
          aria-label="Select drinking posture comparison"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isTurned}
            onClick={() => setMode('turned')}
            className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#265347] ${
              isTurned
                ? 'bg-[#265347] text-[#FCFBF8]'
                : 'text-[#57524A] hover:text-[#1F1C18]'
            }`}
          >
            With an Elder
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isTurned}
            onClick={() => setMode('direct')}
            className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#265347] ${
              !isTurned
                ? 'bg-[#265347] text-[#FCFBF8]'
                : 'text-[#57524A] hover:text-[#1F1C18]'
            }`}
          >
            With Peers
          </button>
        </div>
      </div>

      <div className="my-6 bg-[#F7F4EE] border border-[#E2DDD3] rounded-lg p-4 sm:p-6">
        <svg
          viewBox="0 0 420 230"
          className="w-full h-auto max-h-[240px]"
          role="img"
          aria-label={
            isTurned
              ? 'Top-down diagram showing a younger diner turning 60 degrees away from an elder while shielding the cup'
              : 'Top-down diagram showing two peers facing each other directly across a dining table'
          }
        >
          {/* Low wooden soban table */}
          <rect
            x="110"
            y="68"
            width="200"
            height="94"
            rx="8"
            fill="#EFECE4"
            stroke="#C9C1B3"
            strokeWidth="1.5"
          />
          <line
            x1="126"
            y1="82"
            x2="294"
            y2="82"
            stroke="#DFD9CC"
            strokeWidth="1"
          />
          <line
            x1="126"
            y1="148"
            x2="294"
            y2="148"
            stroke="#DFD9CC"
            strokeWidth="1"
          />

          {/* Elder / Companion on left */}
          <g transform="translate(62, 115)">
            <circle cx="0" cy="0" r="22" fill="#E6E0D4" stroke="#787268" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="9" fill="#57524A" />
            <path d="M9 -4 L18 0 L9 4" fill="none" stroke="#57524A" strokeWidth="1.5" />
            <text
              x="0"
              y="38"
              textAnchor="middle"
              className="fill-[#57524A] text-[11px] font-sans font-medium"
            >
              {isTurned ? 'Elder Guest' : 'Peer Friend'}
            </text>
          </g>

          {/* Elder's cup */}
          <circle cx="142" cy="115" r="10" fill="#FCFBF8" stroke="#8B8376" strokeWidth="1.5" />

          {/* Sightline guide */}
          <line
            x1="92"
            y1="115"
            x2="292"
            y2="115"
            stroke="#C9C1B3"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Younger diner on right with rotating head/torso */}
          <g transform="translate(358, 115)">
            {/* Torso shoulders */}
            <g
              style={{
                transform: isTurned ? 'rotate(48deg)' : 'rotate(0deg)',
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <ellipse
                cx="0"
                cy="0"
                rx="18"
                ry="28"
                fill="#E8F0ED"
                stroke="#265347"
                strokeWidth="1.75"
              />
              {/* Head */}
              <circle cx="-2" cy="0" r="11" fill="#265347" />
              {/* Gaze / direction indicator */}
              <path
                d="M-16 0 L-34 0"
                stroke="#265347"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M-28 -5 L-35 0 L-28 5"
                fill="none"
                stroke="#265347"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Cup held near diner */}
              <circle
                cx="-26"
                cy={isTurned ? '10' : '0'}
                r="8"
                fill="#FCFBF8"
                stroke="#265347"
                strokeWidth="1.75"
              />
              {/* Shielding hand arc when turned */}
              {isTurned && (
                <path
                  d="M-18 19 C-27 21, -34 16, -34 7"
                  fill="none"
                  stroke="#8E3524"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              )}
            </g>
            <text
              x="0"
              y="46"
              textAnchor="middle"
              className="fill-[#1F1C18] text-[11px] font-sans font-semibold"
            >
              You
            </text>
          </g>

          {/* Angle callout */}
          <text
            x="210"
            y="40"
            textAnchor="middle"
            className="fill-[#265347] text-[12px] font-mono font-medium"
          >
            {isTurned
              ? 'Turn 45°–75° away · Shield cup gently'
              : '0° Direct facing · Relaxed eye contact'}
          </text>
        </svg>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#57524A] pb-2 border-b border-[#EFECE4]">
          <span className="font-semibold text-[#1F1C18]">{activeOption.label}</span>
          <span>{activeOption.contextLabel}</span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-[#F7F4EE] p-3 rounded-lg border border-[#E2DDD3]">
            <dt className="flex items-center gap-1.5 font-semibold text-[#1F1C18] mb-1">
              <RotateCw className="w-3.5 h-3.5 text-[#265347]" />
              Head Angle
            </dt>
            <dd className="text-[#57524A] leading-relaxed">{activeOption.headAngle}</dd>
          </div>
          <div className="bg-[#F7F4EE] p-3 rounded-lg border border-[#E2DDD3]">
            <dt className="flex items-center gap-1.5 font-semibold text-[#1F1C18] mb-1">
              <Hand className="w-3.5 h-3.5 text-[#265347]" />
              Hands
            </dt>
            <dd className="text-[#57524A] leading-relaxed">{activeOption.handPosition}</dd>
          </div>
          <div className="bg-[#F7F4EE] p-3 rounded-lg border border-[#E2DDD3]">
            <dt className="flex items-center gap-1.5 font-semibold text-[#1F1C18] mb-1">
              <Eye className="w-3.5 h-3.5 text-[#265347]" />
              Gaze
            </dt>
            <dd className="text-[#57524A] leading-relaxed">{activeOption.eyeLine}</dd>
          </div>
        </dl>

        <p className="text-sm text-[#57524A] leading-relaxed pt-1">
          {activeOption.summary}
        </p>
      </div>
    </div>
  );
}

export function InteractiveStory() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const currentChapter = STORY_CHAPTERS[chapterIndex];
  const progressPercent = ((chapterIndex + 1) / STORY_CHAPTERS.length) * 100;

  return (
    <section
      id="story"
      className="py-16 sm:py-24 border-t border-[#E2DDD3]"
      aria-labelledby="story-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#787268] mb-2">
              Part 01 · Interactive Cultural Story
            </p>
            <h2
              id="story-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1C18] text-balance"
            >
              Why Turning Away Shows Deepest Respect
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#57524A]">
            <span>
              Chapter {chapterIndex + 1} of {STORY_CHAPTERS.length}
            </span>
            <div
              className="w-28 h-1.5 bg-[#E2DDD3] rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[#265347] transition-all duration-200"
                style={{width: `${progressPercent}%`}}
              />
            </div>
          </div>
        </div>

        {/* Chapter selector tabs */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-8"
          role="tablist"
          aria-label="Story chapters"
        >
          {STORY_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === chapterIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setChapterIndex(idx)}
                className={`min-h-[48px] text-left px-4 py-3 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#265347] ${
                  isActive
                    ? 'bg-[#FCFBF8] border-[#265347] text-[#1F1C18]'
                    : 'bg-[#EFECE4]/60 border-[#E2DDD3] text-[#57524A] hover:bg-[#FCFBF8] hover:text-[#1F1C18]'
                }`}
              >
                <div className="text-[11px] font-mono tabular-nums text-[#787268]">
                  Chapter {chapter.number}
                </div>
                <div className="text-sm font-medium mt-0.5 truncate">
                  {chapter.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Two-column editorial stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Visual / Interactive Stage (7 columns) */}
          <div className="lg:col-span-7 flex flex-col">
            {currentChapter.interactiveMode === 'posture' ? (
              <PostureSimulator />
            ) : (
              <figure className="relative bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-3 sm:p-4 flex flex-col h-full">
                <div className="relative overflow-hidden rounded-lg bg-[#EFECE4] aspect-[4/3] lg:flex-1">
                  <ResilientImage
                    src={currentChapter.image || ''}
                    alt={currentChapter.imageAlt || currentChapter.title}
                    titleFallback={currentChapter.title}
                    className="w-full h-full object-cover"
                  />
                  <HanokLatticeCorner className="absolute top-3 left-3 text-[#FCFBF8]/65 pointer-events-none" />
                </div>
                {currentChapter.caption && (
                  <figcaption className="mt-3 px-1 text-xs font-serif italic text-[#57524A] leading-relaxed">
                    {currentChapter.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>

          {/* Narrative Deck (5 columns) */}
          <div className="lg:col-span-5 bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#787268] mb-3">
                <span className="font-mono tabular-nums">
                  {currentChapter.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentChapter.era}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1C18] text-balance leading-tight">
                {currentChapter.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#265347]">
                {currentChapter.subtitle}
              </p>

              <div className="my-5 h-px bg-[#E2DDD3]" />

              <div className="space-y-4 text-[15px] text-[#35312B] leading-[1.7]">
                {currentChapter.narrative.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2DDD3]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#265347] mb-1.5">
                  {currentChapter.culturalInsightTitle}
                </p>
                <p className="text-sm text-[#57524A] leading-relaxed">
                  {currentChapter.culturalInsight}
                </p>
              </div>
            </div>

            {/* Chapter Step Controls */}
            <div className="mt-8 pt-5 border-t border-[#E2DDD3] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setChapterIndex((prev) => Math.max(0, prev - 1))}
                disabled={chapterIndex === 0}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-[#E2DDD3] text-[#1F1C18] bg-[#F7F4EE] hover:bg-[#EFECE4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347]"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {chapterIndex < STORY_CHAPTERS.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setChapterIndex((prev) =>
                      Math.min(STORY_CHAPTERS.length - 1, prev + 1),
                    )
                  }
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium rounded-lg bg-[#265347] hover:bg-[#1D4037] text-[#FCFBF8] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347]"
                >
                  Next Chapter
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="#quiz"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium rounded-lg bg-[#265347] hover:bg-[#1D4037] text-[#FCFBF8] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347]"
                >
                  Continue to Quiz
                  <ChevronRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
