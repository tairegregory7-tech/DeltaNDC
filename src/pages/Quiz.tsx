import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Container, Section, Card, Badge, Button } from '../components/Primitives';
import { Award, Trophy, CheckCircle, XCircle, Shield, HelpCircle, ArrowRight, RotateCcw, Medal } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function Quiz() {
  const [xp, setXP] = useState(250);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [badgesUnlocked, setBadgesUnlocked] = useState<string[]>(['PVC Cadet']);

  const questions: Question[] = [
    {
      id: 'q-101',
      question: 'According to Chapter IV of the Nigerian Constitution, which of the following is guaranteed as a Fundamental Right?',
      options: [
        'A. Right to free state housing',
        'B. Right to freedom of expression and the press',
        'C. Right to a guaranteed employment',
        'D. Right to free international passports'
      ],
      correctAnswer: 1, // Option B
      explanation: 'Section 39 of Chapter IV of the Nigerian Constitution guarantees the Right to Freedom of Expression, including freedom to hold opinions and to receive and impart ideas and information without interference.'
    },
    {
      id: 'q-102',
      question: 'How many Local Government Areas (LGAs) are there in the pilot state for NDV?',
      options: [
        'A. 19 LGAs',
        'B. 25 LGAs',
        'C. 31 LGAs',
        'D. 16 LGAs'
      ],
      correctAnswer: 1, // Option B
      explanation: 'The region comprises exactly 25 Local Government Areas (LGAs), divided across three Senatorial Districts.',
    },
    {
      id: 'q-103',
      question: 'What revolutionary technology was introduced by INEC to ensure real-time digital polling unit results transparency?',
      options: [
        'A. Card Reader v2',
        'B. SMS Ballot Tokenizer',
        'C. BVAS & IReV Portal',
        'D. Satellite Polling Station'
      ],
      correctAnswer: 2, // Option C
      explanation: 'The Bimodal Voter Accreditation System (BVAS) and the INEC Results Viewer (IReV) portal are the twin anchors of the Electoral Act 2022 reforms, ensuring secure biometric voting and live digital ballot ledger audits.'
    },
    {
      id: 'q-104',
      question: 'Under the "Not-Too-Young-To-Run" framework, what is the constitutional minimum age requirement to run for the Federal House of Representatives?',
      options: [
        'A. 21 Years',
        'B. 30 Years',
        'C. 25 Years',
        'D. 18 Years'
      ],
      correctAnswer: 2, // Option C
      explanation: 'The historic Not-Too-Young-To-Run constitutional amendment successfully lowered the age qualification for the House of Representatives from 30 down to 25 years, empowering young Nigerian leaders.'
    }
  ];

  const currentQuestion = questions[currentQuestionIdx];

  const handleAnswerSubmit = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setIsAnswered(true);

    if (optionIndex === currentQuestion.correctAnswer) {
      setXP((prev) => prev + 50); // Correct gives 50 XP
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      setQuizComplete(true);
      // Automatically unlock "Initiative Scholar" badge if they scored at least 3 correct
      if (score >= 2 && !badgesUnlocked.includes('Initiative Scholar')) {
        setBadgesUnlocked((prev) => [...prev, 'Initiative Scholar']);
        setXP((prev) => prev + 100); // 100 XP Bonus for badge!
      }
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setCurrentQuestionIdx(0);
    setScore(0);
    setQuizComplete(false);
  };

  return (
    <Container size="lg" className="py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <Badge variant="success" className="font-mono text-[9px] tracking-widest py-1 px-3 mb-3">
          GAMIFIED CIVIC TRIVIA & XP ENGINE
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-3 tracking-tight">
          Civic Quiz
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
          Test your constitutional knowledge, earn Experience Points (XP), and unlock verified badges as a certified Scholar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
        
        {/* Play Area */}
        <div className="lg:col-span-2">
          {quizComplete ? (
            <Card className="border-gray-100/50 p-8 text-center flex flex-col items-center justify-center">
              <div className="h-16 w-16 bg-amber-50 dark:bg-amber-950/20 text-amber-500 border border-amber-200 dark:border-amber-900/30 rounded-full flex items-center justify-center mb-4">
                <Trophy className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-2">
                Quiz Completed!
              </h2>
              <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-sm mb-6 leading-relaxed">
                Outstanding! You scored <strong className="text-brand-green font-mono">{score} / {questions.length}</strong> and earned an additional <strong className="text-brand-green font-mono">+{score * 50} XP</strong>.
              </p>

              {score >= 2 && (
                <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-3 text-left max-w-md">
                  <div className="p-2 bg-emerald-500 text-white rounded-lg">
                    <Medal className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Badge Unlocked: Scholar!</h4>
                    <p className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80">You have qualified for direct democratic Chapter Coordinator eligibility with a 100 XP bonus!</p>
                  </div>
                </div>
              )}

              <Button variant="primary" size="md" leftIcon={<RotateCcw className="w-4 h-4" />} onClick={handleReset}>
                Play Again
              </Button>
            </Card>
          ) : (
            <Card className="border-gray-100/50 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-mono font-bold text-brand-green tracking-wider uppercase">
                  QUESTION {currentQuestionIdx + 1} OF {questions.length}
                </span>
                <Badge variant="neutral" className="text-[10px] font-mono font-semibold">
                  +50 XP
                </Badge>
              </div>

              {/* Question Card */}
              <h2 className="text-base sm:text-lg font-bold text-gray-950 dark:text-neutral-100 leading-snug mb-6">
                {currentQuestion.question}
              </h2>

              {/* Options grid */}
              <div className="flex flex-col gap-3 mb-6">
                {currentQuestion.options.map((option, idx) => {
                  let btnStyles = 'w-full text-left p-4 rounded-xl border text-xs font-medium transition-colors duration-150 relative flex items-center justify-between ';
                  let statusIndicator = null;

                  if (!isAnswered) {
                    btnStyles += 'border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer';
                  } else {
                    if (idx === currentQuestion.correctAnswer) {
                      btnStyles += 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400';
                      statusIndicator = <CheckCircle className="w-5 h-5 text-emerald-500" />;
                    } else if (idx === selectedOption) {
                      btnStyles += 'border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 text-red-800 dark:text-red-400';
                      statusIndicator = <XCircle className="w-5 h-5 text-red-500" />;
                    } else {
                      btnStyles += 'border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleAnswerSubmit(idx)}
                      className={btnStyles}
                    >
                      <span>{option}</span>
                      {statusIndicator}
                    </button>
                  );
                })}
              </div>

              {/* Explanation box */}
              {isAnswered && (
                <div
                  className="p-4 rounded-xl border border-gray-100 dark:border-neutral-800 bg-gray-50 dark:bg-neutral-950 text-xs text-gray-500 dark:text-neutral-400 leading-relaxed mb-6"
                >
                  <div className="font-bold text-gray-900 dark:text-neutral-300 mb-1 flex items-center gap-1.5 font-mono">
                    <HelpCircle className="w-4 h-4 text-brand-green" /> Why this is correct:
                  </div>
                  {currentQuestion.explanation}
                </div>
              )}

              {/* Next question button */}
              {isAnswered && (
                <Button 
                  variant="primary" 
                  size="md" 
                  className="w-full sm:w-auto" 
                  onClick={handleNext}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  {currentQuestionIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </Button>
              )}
            </Card>
          )}
        </div>

        {/* Stats and Leaderboard Teaser Sidebar */}
        <div className="flex flex-col gap-6">
          {/* XP Progress Card */}
          <Card className="border-gray-100/50 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 text-brand-green text-left">
                <Shield className="w-5 h-5 animate-pulse" />
                <h3 className="text-sm font-display font-bold text-gray-900 dark:text-neutral-100">
                  Your Scholar Rating
                </h3>
              </div>
              <div className="flex items-baseline gap-2 mb-2 text-left">
                <span className="text-3xl font-mono font-extrabold text-brand-green leading-none">
                  {xp}
                </span>
                <span className="text-xs font-mono font-semibold text-gray-400 dark:text-neutral-500 uppercase">
                  XP POINTS
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed mb-4 text-left">
                Unlock "Constitution Tutor" rank at 500 XP to qualify as a campus coordinator.
              </p>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-gray-100 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-brand-green h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (xp / 500) * 100)}%` }}
              />
            </div>
          </Card>

          {/* Badges Earned List */}
          <Card className="border-gray-100/50 p-6 text-left">
            <h3 className="text-xs font-mono font-bold tracking-wider text-gray-400 dark:text-neutral-500 uppercase mb-4">
              UNLOCKED BADGES ({badgesUnlocked.length})
            </h3>
            <div className="flex flex-col gap-4">
              {badgesUnlocked.map((badgeName) => (
                <div key={badgeName} className="flex gap-3 items-center">
                  <div className="h-10 w-10 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-600 flex items-center justify-center border border-amber-100 dark:border-amber-900/30 flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 dark:text-neutral-100">
                      {badgeName === 'PVC Cadet' ? 'PVC Cadet Badge' : 'Scholar Badge'}
                    </h4>
                    <p className="text-[10px] text-gray-400 dark:text-neutral-500">
                      {badgeName === 'PVC Cadet' 
                        ? 'Earned for validating PVC details.' 
                        : 'Scored high on daily Constitution challenges.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </Container>
  );
}
