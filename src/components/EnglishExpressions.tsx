import {useState} from 'react';
import {Check, MessageSquare, Volume2} from 'lucide-react';
import {ENGLISH_EXPRESSIONS} from '../data/culturalContent';

export function EnglishExpressions() {
  const [practicedIds, setPracticedIds] = useState<string[]>([]);
  const [activeTabByCard, setActiveTabByCard] = useState<
    Record<string, 'sentence' | 'dialogue'>
  >({});

  const togglePracticed = (id: string) => {
    setPracticedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const setCardTab = (id: string, tab: 'sentence' | 'dialogue') => {
    setActiveTabByCard((prev) => ({
      ...prev,
      [id]: tab,
    }));
  };

  return (
    <section
      id="expressions"
      className="py-16 sm:py-24 border-t border-[#E2DDD3]"
      aria-labelledby="expressions-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#787268] mb-2">
              Part 03 · Language &amp; Cultural Fluency
            </p>
            <h2
              id="expressions-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1C18] text-balance"
            >
              Three Essential English Expressions
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#57524A] max-w-2xl leading-relaxed">
              Use these natural English phrases to discuss respect, social hierarchy, and shared cultural customs with classmates and hosts.
            </p>
          </div>

          <div className="text-xs font-mono tabular-nums text-[#57524A] whitespace-nowrap">
            {practicedIds.length} / {ENGLISH_EXPRESSIONS.length} Practiced
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {ENGLISH_EXPRESSIONS.map((item) => {
            const activeTab = activeTabByCard[item.id] || 'sentence';
            const isPracticed = practicedIds.includes(item.id);

            return (
              <article
                key={item.id}
                className="bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#787268] mb-3">
                    <span className="font-mono">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.category}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#1F1C18] leading-snug">
                    &ldquo;{item.phrase}&rdquo;
                  </h3>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-[#787268]">
                    <Volume2 className="w-3.5 h-3.5 text-[#265347]" />
                    Stress: {item.pronunciation}
                  </p>

                  <div className="my-5 h-px bg-[#E2DDD3]" />

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57524A] mb-1">
                        Meaning
                      </h4>
                      <p className="text-sm text-[#1F1C18] leading-relaxed">
                        {item.meaning}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57524A] mb-1">
                        Cultural Connection
                      </h4>
                      <p className="text-sm text-[#57524A] leading-relaxed">
                        {item.culturalLink}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2DDD3]">
                  <div
                    className="grid grid-cols-2 gap-1 p-1 bg-[#EFECE4] border border-[#E2DDD3] rounded-lg mb-4"
                    role="tablist"
                    aria-label={`Practice options for ${item.phrase}`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'sentence'}
                      onClick={() => setCardTab(item.id, 'sentence')}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347] ${
                        activeTab === 'sentence'
                          ? 'bg-[#FCFBF8] text-[#1F1C18]'
                          : 'text-[#57524A] hover:text-[#1F1C18]'
                      }`}
                    >
                      Example
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'dialogue'}
                      onClick={() => setCardTab(item.id, 'dialogue')}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347] ${
                        activeTab === 'dialogue'
                          ? 'bg-[#FCFBF8] text-[#1F1C18]'
                          : 'text-[#57524A] hover:text-[#1F1C18]'
                      }`}
                    >
                      Dialogue
                    </button>
                  </div>

                  <div className="bg-[#F7F4EE] border border-[#E2DDD3] rounded-lg p-4 min-h-[120px] flex flex-col justify-center">
                    {activeTab === 'sentence' ? (
                      <p className="text-sm text-[#1F1C18] italic font-serif text-[17px] leading-relaxed">
                        &ldquo;{item.exampleSentence}&rdquo;
                      </p>
                    ) : (
                      <div className="space-y-2.5 text-xs leading-relaxed">
                        <div>
                          <span className="font-semibold text-[#1F1C18]">
                            {item.dialogue.speakerA}:
                          </span>{' '}
                          <span className="text-[#57524A]">
                            &ldquo;{item.dialogue.lineA}&rdquo;
                          </span>
                        </div>
                        <div className="pt-2 border-t border-[#E2DDD3]">
                          <span className="font-semibold text-[#265347]">
                            {item.dialogue.speakerB}:
                          </span>{' '}
                          <span className="text-[#1F1C18]">
                            &ldquo;{item.dialogue.lineB}&rdquo;
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePracticed(item.id)}
                    aria-pressed={isPracticed}
                    className={`mt-4 w-full min-h-[44px] px-4 py-2 text-xs font-medium rounded-lg border inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#265347] ${
                      isPracticed
                        ? 'bg-[#E8F0ED] border-[#265347] text-[#1D4037]'
                        : 'bg-[#FCFBF8] border-[#E2DDD3] text-[#1F1C18] hover:bg-[#EFECE4]'
                    }`}
                  >
                    {isPracticed ? (
                      <>
                        <Check className="w-4 h-4 text-[#265347]" />
                        Marked as Practiced
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 text-[#57524A]" />
                        Mark Expression as Practiced
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
