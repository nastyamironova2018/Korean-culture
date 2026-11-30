import {BookOpen, Compass, HelpCircle, MessageSquareQuote} from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  {id: 'overview', label: 'Overview', icon: Compass},
  {id: 'story', label: 'Story', icon: BookOpen},
  {id: 'quiz', label: 'Quiz', icon: HelpCircle},
  {id: 'expressions', label: 'Expressions', icon: MessageSquareQuote},
];

export function Header({activeSection, onNavigate}: HeaderProps) {
  return (
    <>
      <header className="w-full border-b border-[#E2DDD3] bg-[#F7F4EE]/95 md:sticky md:top-0 md:z-40 md:backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1F1C18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#265347]"
          >
            Beyond the Glass
          </a>

          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#265347] ${
                    isActive
                      ? 'text-[#1F1C18]'
                      : 'text-[#57524A] hover:text-[#1F1C18]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#265347] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#FCFBF8] bg-[#265347] hover:bg-[#1D4037] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#265347]"
            >
              Take the Quiz
            </button>
          </div>
        </div>
      </header>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FCFBF8]/95 backdrop-blur-md border-t border-[#E2DDD3]"
        aria-label="Mobile Section Navigation"
      >
        <div className="grid grid-cols-4 h-[60px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#265347] ${
                  isActive
                    ? 'text-[#265347] font-semibold'
                    : 'text-[#57524A] hover:text-[#1F1C18]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="text-[11px] leading-tight mt-1 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
