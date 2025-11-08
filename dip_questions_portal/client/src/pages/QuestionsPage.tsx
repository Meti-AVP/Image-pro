import { useEffect, useState } from "react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";

interface Question {
  id: number;
  type: "mcq" | "truefalse";
  question: string;
  options?: string[];
  correctAnswer: number | boolean;
  explanation: string;
}

interface Lecture {
  id: number;
  title: string;
  totalQuestions: number;
  questions: Question[];
}

export default function QuestionsPage() {
  const params = useParams();
  const lectureId = parseInt(params.lectureId || "1");
  const [, navigate] = useLocation();

  const [lecture, setLecture] = useState<Lecture | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | boolean | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("/questions.json");
        const data = await response.json();
        const foundLecture = data.lectures.find(
          (l: Lecture) => l.id === lectureId
        );
        if (foundLecture) {
          setLecture(foundLecture);
          setSelectedAnswers(new Array(foundLecture.questions.length).fill(null));
        }
      } catch (error) {
        console.error("Error loading questions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [lectureId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-pink-200 border-t-pink-600 animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (!lecture) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">Lecture not found</p>
          <Link href="/">
            <a>
              <Button>Back to Home</Button>
            </a>
          </Link>
        </Card>
      </div>
    );
  }

  const currentQuestion = lecture.questions[currentQuestionIndex];
  const isAnswered = selectedAnswers[currentQuestionIndex] !== null;
  const isCorrect =
    isAnswered &&
    selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer;

  const handleSelectAnswer = (answer: number | boolean) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setSelectedAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < lecture.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setShowExplanation(false);
    }
  };

  const correctCount = selectedAnswers.filter((answer, index) => {
    return answer === lecture.questions[index].correctAnswer;
  }).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="border-b border-pink-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <a className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                Back
              </a>
            </Link>
            <div className="text-center flex-1">
              <h1 className="text-xl font-bold text-gray-900">
                Lecture {lecture.id}: {lecture.title}
              </h1>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                Score: {correctCount}/{lecture.questions.length}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-pink-500 to-rose-500 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentQuestionIndex + 1) / lecture.questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Question Panel */}
          <div className="lg:col-span-3">
            <Card className="p-8 border-pink-100">
              {/* Question Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-pink-600">
                    Question {currentQuestionIndex + 1} of {lecture.questions.length}
                  </span>
                  <span className="text-sm font-semibold text-gray-500">
                    {currentQuestion.type === "mcq" ? "Multiple Choice" : "True/False"}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Answer Options */}
              <div className="mb-8">
                {currentQuestion.type === "mcq" && currentQuestion.options ? (
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleSelectAnswer(index)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                          selectedAnswers[currentQuestionIndex] === index
                            ? isCorrect
                              ? "border-green-500 bg-green-50"
                              : "border-red-500 bg-red-50"
                            : "border-gray-200 hover:border-pink-300 bg-white hover:bg-pink-50"
                        }`}
                        disabled={isAnswered}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-gray-900">
                            {option}
                          </span>
                          {selectedAnswers[currentQuestionIndex] === index && (
                            <div>
                              {isCorrect ? (
                                <Check className="w-5 h-5 text-green-600" />
                              ) : (
                                <X className="w-5 h-5 text-red-600" />
                              )}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {[
                      { label: "True", value: true },
                      { label: "False", value: false },
                    ].map((option) => (
                      <button
                        key={String(option.value)}
                        onClick={() => handleSelectAnswer(option.value)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                          selectedAnswers[currentQuestionIndex] === option.value
                            ? isCorrect
                              ? "border-green-500 bg-green-50"
                              : "border-red-500 bg-red-50"
                            : "border-gray-200 hover:border-pink-300 bg-white hover:bg-pink-50"
                        }`}
                        disabled={isAnswered}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-gray-900">
                            {option.label}
                          </span>
                          {selectedAnswers[currentQuestionIndex] === option.value && (
                            <div>
                              {isCorrect ? (
                                <Check className="w-5 h-5 text-green-600" />
                              ) : (
                                <X className="w-5 h-5 text-red-600" />
                              )}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Explanation */}
              {showExplanation && (
                <div
                  className={`p-4 rounded-lg border-l-4 ${
                    isCorrect
                      ? "bg-green-50 border-green-500"
                      : "bg-blue-50 border-blue-500"
                  }`}
                >
                  <p className="font-semibold text-gray-900 mb-2">
                    {isCorrect ? "✓ Correct!" : "Explanation:"}
                  </p>
                  <p className="text-gray-700">{currentQuestion.explanation}</p>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-8">
                <Button
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                <div className="flex-1"></div>
                <Button
                  onClick={handleNext}
                  disabled={currentQuestionIndex === lecture.questions.length - 1}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white flex items-center gap-2"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>

          {/* Sidebar - Question Navigator */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-pink-100 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4">Questions</h3>
              <div className="grid grid-cols-5 gap-2 max-h-96 overflow-y-auto">
                {lecture.questions.map((_, index) => {
                  const answered = selectedAnswers[index] !== null;
                  const correct =
                    answered &&
                    selectedAnswers[index] ===
                      lecture.questions[index].correctAnswer;

                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentQuestionIndex(index);
                        setShowExplanation(false);
                      }}
                      className={`w-full aspect-square rounded-lg font-semibold text-sm transition-all ${
                        index === currentQuestionIndex
                          ? "ring-2 ring-pink-500 ring-offset-2"
                          : ""
                      } ${
                        answered
                          ? correct
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>

              {/* Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Answered:</span>
                    <span className="font-semibold text-gray-900">
                      {selectedAnswers.filter((a) => a !== null).length}/
                      {lecture.questions.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Correct:</span>
                    <span className="font-semibold text-green-600">
                      {correctCount}/{lecture.questions.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Score:</span>
                    <span className="font-semibold text-pink-600">
                      {Math.round((correctCount / lecture.questions.length) * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
