import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Zap, Target, BarChart3 } from "lucide-react";

export default function Home() {
  const lectures = [
    {
      id: 1,
      title: "Introduction to Digital Image Processing",
      questions: 145,
      description: "Fundamentals of image processing, image acquisition, and digital representation",
      icon: BookOpen,
    },
    {
      id: 2,
      title: "Image Representation and Display in MATLAB",
      questions: 280,
      description: "MATLAB image handling, color models, data types, and display techniques",
      icon: Zap,
    },
    {
      id: 3,
      title: "Point Operations and Histograms",
      questions: 195,
      description: "Arithmetic operations, image complement, histogram analysis and equalization",
      icon: BarChart3,
    },
    {
      id: 4,
      title: "Spatial Filtering",
      questions: 240,
      description: "Neighbourhood processing, linear filters, smoothing, and edge enhancement",
      icon: Target,
    },
    {
      id: 5,
      title: "Frequency Domain Analysis and Fourier Transform",
      questions: 165,
      description: "DFT, FFT, frequency domain filtering, and applications",
      icon: Zap,
    },
  ];

  const totalQuestions = lectures.reduce((sum, l) => sum + l.questions, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="border-b border-pink-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  DIP Questions Portal
                </h1>
                <p className="text-sm text-gray-500">Digital Image Processing Study Guide</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Master Digital Image Processing
          </h2>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Comprehensive question bank with {totalQuestions}+ questions across 5 lectures
          </p>
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600">{lectures.length}</div>
              <div className="text-sm text-gray-600">Lectures</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-rose-600">{totalQuestions}+</div>
              <div className="text-sm text-gray-600">Questions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500">2</div>
              <div className="text-sm text-gray-600">Question Types</div>
            </div>
          </div>
        </div>

        {/* Lectures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {lectures.map((lecture) => {
            const IconComponent = lecture.icon;
            return (
              <Link key={lecture.id} href={`/lecture/${lecture.id}`}>
                <a className="group h-full">
                  <Card className="h-full p-6 hover:shadow-lg transition-all duration-300 hover:border-pink-300 cursor-pointer hover:scale-105 transform">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center group-hover:from-pink-200 group-hover:to-rose-200 transition-colors">
                        <IconComponent className="w-6 h-6 text-pink-600" />
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-pink-100 text-pink-700">
                        {lecture.questions} Q
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
                      Lecture {lecture.id}
                    </h3>
                    <p className="text-sm font-semibold text-gray-700 mb-3">
                      {lecture.title}
                    </p>
                    <p className="text-sm text-gray-600 mb-4">
                      {lecture.description}
                    </p>
                    <Button
                      className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white"
                      size="sm"
                    >
                      Start Quiz →
                    </Button>
                  </Card>
                </a>
              </Link>
            );
          })}
        </div>

        {/* Features Section */}
        <section className="bg-white rounded-2xl border border-pink-100 p-8 mb-12">
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-900">
            Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-pink-600">✓</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Multiple Choice Questions</h4>
              <p className="text-sm text-gray-600">
                Test your understanding with comprehensive MCQ questions
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-rose-600">✓</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">True/False Questions</h4>
              <p className="text-sm text-gray-600">
                Verify your knowledge with true/false statement questions
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-pink-600">✓</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Detailed Explanations</h4>
              <p className="text-sm text-gray-600">
                Learn from detailed explanations for every answer
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">
            Ready to test your knowledge? Select a lecture above to begin!
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-pink-100 bg-white/50 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600 text-sm">
          <p>Digital Image Processing Questions Portal © 2024</p>
          <p className="mt-2">Comprehensive study material for Dr. Shaimaa Elsabbahi's course</p>
        </div>
      </footer>
    </div>
  );
}
