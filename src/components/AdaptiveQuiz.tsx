import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Brain, Clock } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  explanation: string;
}

const AdaptiveQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const questions: Question[] = [
    {
      id: 1,
      question: "What is the result of 2³ + 4²?",
      options: ["20", "24", "18", "16"],
      correct: 1,
      difficulty: 'Easy',
      explanation: "2³ = 8 and 4² = 16, so 8 + 16 = 24"
    },
    {
      id: 2,
      question: "Which of the following is a prime number?",
      options: ["15", "21", "17", "25"],
      correct: 2,
      difficulty: 'Medium',
      explanation: "17 is only divisible by 1 and itself, making it a prime number."
    },
    {
      id: 3,
      question: "Solve for x: 3x + 7 = 22",
      options: ["x = 5", "x = 4", "x = 6", "x = 3"],
      correct: 0,
      difficulty: 'Hard',
      explanation: "3x = 22 - 7 = 15, therefore x = 15/3 = 5"
    }
  ];

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === currentQ.correct) {
      setScore(score + 1);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(30);
      } else {
        // Quiz completed
        console.log("Quiz completed! Final score:", score);
      }
    }, 2000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-success text-success-foreground';
      case 'Medium': return 'bg-warning text-warning-foreground';
      case 'Hard': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Adaptive Assessment
          </h2>
          <p className="text-xl text-muted-foreground">
            AI-powered quiz that adapts to your performance in real-time
          </p>
        </div>

        <Card className="p-8 bg-gradient-card border-0 shadow-educational-lg">
          {/* Quiz Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Brain className="w-8 h-8 text-primary" />
              <div>
                <div className="text-lg font-semibold text-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </div>
                <div className="text-sm text-muted-foreground">Mathematics Assessment</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className={getDifficultyColor(currentQ.difficulty)}>
                {currentQ.difficulty}
              </Badge>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="font-mono">{timeLeft}s</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Progress</span>
              <span className="text-sm text-primary font-bold">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3 bg-muted" />
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              {currentQ.question}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`p-4 text-left rounded-lg border-2 transition-smooth ${
                    selectedAnswer === index
                      ? showResult
                        ? index === currentQ.correct
                          ? 'border-success bg-success/10 text-success'
                          : 'border-destructive bg-destructive/10 text-destructive'
                        : 'border-primary bg-primary/10 text-primary'
                      : showResult && index === currentQ.correct
                      ? 'border-success bg-success/10 text-success'
                      : 'border-border bg-background hover:border-primary/50 text-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showResult && (
                      <div>
                        {index === currentQ.correct ? (
                          <CheckCircle className="w-6 h-6 text-success" />
                        ) : selectedAnswer === index ? (
                          <XCircle className="w-6 h-6 text-destructive" />
                        ) : null}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Explanation */}
          {showResult && (
            <div className="mb-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Explanation</h4>
                  <p className="text-muted-foreground">{currentQ.explanation}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              Score: {score}/{currentQuestion + (showResult ? 1 : 0)}
            </div>
            <Button
              variant="educational"
              size="lg"
              onClick={handleNext}
              disabled={selectedAnswer === null || showResult}
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AdaptiveQuiz;