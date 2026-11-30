import {useState} from 'react';
import {AlertCircle, CheckCircle2, ChevronRight, RotateCcw} from 'lucide-react';
import {QUIZ_QUESTIONS} from '../data/culturalContent';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function EtiquetteQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const hasAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const totalQuestions = QUIZ_QUESTIONS.length;
  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnswered) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
  };

  const getScoreFeedback = (finalScore: number) => {
    if (finalScore === 5) {
      return {
        headline: 'Table Etiquette Master',
        message:
          'You understand both the Confucian heritage and the thoughtful everyday nuances of dining with elders in Korea.',
      };
    }
    if (finalScore >= 3) {
      return {
        headline: 'Thoughtful Cultural Guest',
        message:
          'You have a strong grasp of Korean drinking etiquette. Review any missed nuances below before your next shared meal.',
      };
    }
    return {
      headline: 'Curious Explorer',
      message:
        'Great start! Revisit the interactive story above or review the explanations below to build confidence at the table.',
    };
  };

  return (
    <section
      id="quiz"
      className="py-16 sm:py-24 border-t border-[#E2DDD3] bg-[#EFECE4]/55"
      aria-labelledby="quiz-heading"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#787268] mb-2">
              Part 02 · Five-Question Knowledge Check
            </p>
            <h2
              id="quiz-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1C18] text-balance"
            >
              Korean Drinking Etiquette Quiz
            </h2>
          </div>

          {!isCompleted && (
            <div className="text-xs font-mono tabular-nums text-[#57524A] whitespace-nowrap">
              Question {currentIndex + 1} of {totalQuestions}
            </div>
          )}
        </div>

        {!isCompleted ? (
          <div className="bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-6 sm:p-8">
            {/* Segmented progress bar */}
            <div
              className="grid grid-cols-5 gap-2 mb-7"
              aria-hidden="true"
            >
              {QUIZ_QUESTIONS.map((q, idx) => {
                const answered = selectedAnswers[q.id] !== undefined;
                const current = idx === currentIndex;
                return (
                  <div
                    key={q.id}
                    className={`h-1.5 rounded-full transition-colors duration-200 ${
                      answered
                        ? 'bg-[#265347]'
                        : current
                          ? 'bg-[#8B8376]'
                          : 'bg-[#E2DDD3]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="text-xs text-[#787268] mb-2">
              Topic · {currentQuestion.topic}
            </div>

            <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#1F1C18] leading-snug text-balance mb-6">
              {currentQuestion.question}
            </h3>

            <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isOptionCorrect = idx === currentQuestion.correctIndex;

                let containerStyle =
                  'bg-[#F7F4EE] border-[#E2DDD3] text-[#1F1C18] hover:border-[#8B8376] hover:bg-[#EFECE4]/70';
                let badgeStyle = 'bg-[#FCFBF8] border-[#D6CFC2] text-[#57524A]';

                if (hasAnswered) {
                  if (isOptionCorrect) {
                    containerStyle =
                      'bg-[#E8F0ED] border-[#265347] text-[#1F1C18]';
                    badgeStyle =
                      'bg-[#265347] border-[#265347] text-[#FCFBF8]';
                  } else if (isSelected && !isOptionCorrect) {
                    containerStyle =
                      'bg-[#F8EAE7] border-[#8E3524] text-[#1F1C18]';
                    badgeStyle =
                      'bg-[#8E3524] border-[#8E3524] text-[#FCFBF8]';
                  } else {
                    containerStyle =
                      'bg-[#F7F4EE]/60 border-[#E2DDD3] text-[#787268]';
                    badgeStyle = 'bg-[#F7F4EE] border-[#E2DDD3] text-[#787268]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[52px] text-left p-4 rounded-lg border flex items-start gap-3.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#265347] ${
                      hasAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${containerStyle}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md border text-xs font-mono font-medium flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-relaxed flex-1">
                      {option}
                    </span>
                    {hasAnswered && isOptionCorrect && (
                      <CheckCircle2
                        className="w-5 h-5 text-[#265347] shrink-0 mt-0.5"
                        aria-label="Correct option"
                      />
                    )}
                    {hasAnswered && isSelected && !isOptionCorrect && (
                      <AlertCircle
                        className="w-5 h-5 text-[#8E3524] shrink-0 mt-0.5"
                        aria-label="Incorrect selection"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`mt-6 p-5 rounded-lg border ${
                  isCorrect
                    ? 'bg-[#E8F0ED]/70 border-[#265347]/40'
                    : 'bg-[#F8EAE7]/70 border-[#8E3524]/40'
                }`}
                aria-live="polite"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#265347] shrink-0" />
                      <span className="text-sm font-semibold text-[#1D4037]">
                        Correct
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-[#8E3524] shrink-0" />
                      <span className="text-sm font-semibold text-[#8E3524]">
                        Not Quite — Option {OPTION_LETTERS[currentQuestion.correctIndex]} is best
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-[#35312B] leading-relaxed">
                  {currentQuestion.explanation}
                </p>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#265347] hover:bg-[#1D4037] text-[#FCFBF8] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#265347]"
                  >
                    {currentIndex < totalQuestions - 1
                      ? 'Next Question'
                      : 'View Results'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#FCFBF8] border border-[#E2DDD3] rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pb-6 border-b border-[#E2DDD3]">
              <div>
                <p className="text-xs font-mono tabular-nums text-[#787268] mb-1">
                  Final Score · {score} / {totalQuestions} Correct
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#1F1C18]">
                  {getScoreFeedback(score).headline}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#57524A] mt-2 max-w-xl leading-relaxed">
                  {getScoreFeedback(score).message}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#265347] hover:bg-[#1D4037] text-[#FCFBF8] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#265347]"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#E2DDD3]">
              {QUIZ_QUESTIONS.map((q, index) => {
                const userAnswer = selectedAnswers[q.id];
                const right = userAnswer === q.correctIndex;
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-[#787268]">
                          <span className="font-mono tabular-nums">
                            Q{index + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{q.topic}</span>
                        </div>
                        <p className="text-sm font-semibold text-[#1F1C18]">
                          {q.question}
                        </p>
                        <p className="text-xs text-[#57524A] leading-relaxed pt-1">
                          {q.explanation}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5 text-xs font-medium mt-0.5">
                        {right ? (
                          <span className="inline-flex items-center gap-1 text-[#265347]">
                            <CheckCircle2 className="w-4 h-4" />
                            Correct
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#8E3524]">
                            <AlertCircle className="w-4 h-4" />
                            Missed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
