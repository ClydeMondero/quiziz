import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getSavedQuestions } from "@/services/questions";
import { CheckCircle2, ChevronLeft, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

export type Question = {
  id: string;
  question: string;
  answer: string;
  choices: string[];
};

function Quiz() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Shuffle array helper
  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Load and randomize questions
  // Load and randomize questions
  const startQuiz = () => {
    const savedQuestions: Question[] = getSavedQuestions();

    // Ensure each question has the correct answer in choices
    const processedQuestions = savedQuestions.map((q) => {
      let choices = [...q.choices];

      // If the correct answer is not in choices, add it
      if (!choices.includes(q.answer)) {
        choices.push(q.answer);
      }

      // Ensure we have exactly 4 choices
      if (choices.length < 4) {
        // Pad with unique placeholders if needed
        while (choices.length < 4) {
          choices.push(`Option ${choices.length + 1}`);
        }
      } else if (choices.length > 4) {
        // Keep the correct answer and 3 others
        const correctAnswer = q.answer;
        const otherChoices = choices.filter((c) => c !== correctAnswer);
        choices = [correctAnswer, ...shuffleArray(otherChoices).slice(0, 3)];
      }

      // Shuffle choices so correct answer isn't always in the same position
      return {
        ...q,
        choices: shuffleArray(choices),
      };
    });

    const randomized = shuffleArray(processedQuestions);
    setQuestions(randomized);
    setQuizStarted(true);
    setCurrentIndex(0);
    setScore(0);
    setAnsweredQuestions(0);
    setQuizFinished(false);
  };

  const currentQuestion = questions[currentIndex];
  const progress =
    questions.length > 0 ? (answeredQuestions / questions.length) * 100 : 0;

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.answer;
    if (isCorrect) {
      setScore(score + 1);
    }
    setShowResult(true);
    setAnsweredQuestions(answeredQuestions + 1);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer("");
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuizFinished(false);
    setSelectedAnswer("");
    setShowResult(false);
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen  flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <Button asChild variant="ghost" size="icon">
              <Link to="/">
                <ChevronLeft />
              </Link>
            </Button>
            <CardTitle className="text-3xl font-bold">Quiz Time!</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-6">
              Click the button below to start. Questions will be presented in
              random order.
            </p>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button onClick={startQuiz} size="lg" className="w-full">
              Start Quiz
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen  flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <Button asChild variant="ghost" size="icon">
              <Link to="/">
                <ChevronLeft />
              </Link>
            </Button>

            <CardTitle className="text-3xl font-bold">Quiz Complete!</CardTitle>
            <CardDescription>Here are your results</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-6xl font-bold ">
              {score}/{questions.length}
            </div>
            <div className="text-2xl font-semibold">{percentage}%</div>
            <p className="text-gray-600">
              {percentage >= 80
                ? "🎉 Excellent work!"
                : percentage >= 60
                ? "👍 Good job!"
                : "💪 Keep practicing!"}
            </p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button onClick={resetQuiz} size="lg" className="w-full">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen  flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <Button asChild variant="ghost" size="icon">
            <Link to="/">
              <ChevronLeft />
            </Link>
          </Button>

          <div className="flex justify-between items-center mb-2">
            <CardDescription>
              Question {currentIndex + 1} of {questions.length}
            </CardDescription>
            <CardDescription className="font-semibold">
              Score: {score}/{answeredQuestions}
            </CardDescription>
          </div>
          <Progress value={progress} className="h-2" />
          <CardTitle className="text-2xl mt-4">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={selectedAnswer}
            onValueChange={setSelectedAnswer}
            disabled={showResult}
          >
            <div className="space-y-3">
              {currentQuestion.choices.map((choice, index) => {
                const isSelected = selectedAnswer === choice;
                const isCorrect = choice === currentQuestion.answer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                      showCorrect
                        ? "border-green-500 bg-green-50"
                        : showIncorrect
                        ? "border-red-500 bg-red-50"
                        : isSelected
                        ? "border-primary bg-background"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <RadioGroupItem value={choice} id={`choice-${index}`} />
                    <Label
                      htmlFor={`choice-${index}`}
                      className="flex-1 cursor-pointer font-medium"
                    >
                      {choice.toUpperCase()}
                    </Label>
                    {showCorrect && (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    )}
                    {showIncorrect && (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                );
              })}
            </div>
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-end space-x-2">
          {!showResult ? (
            <Button onClick={handleSubmit} disabled={!selectedAnswer} size="lg">
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext} size="lg">
              {currentIndex < questions.length - 1
                ? "Next Question"
                : "Finish Quiz"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

export default Quiz;
