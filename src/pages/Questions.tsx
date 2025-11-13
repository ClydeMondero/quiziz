import AddQuestion from "@/components/AddQuestion";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { getSavedQuestions } from "@/services/questions";
import type { Question } from "@/types/shared";
import { BadgeQuestionMark, ChevronLeft, EyeOff, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

function Questions() {
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    const savedQuestions = getSavedQuestions();
    setQuestions(savedQuestions);
  }, []);

  return (
    <div className="w-screen h-screen flex flex-col p-4">
      <div className="flex items-center">
        <Button size="icon" variant="ghost" asChild>
          <Link to="/">
            <ChevronLeft />
          </Link>
        </Button>
        <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
          Questions
        </h4>
      </div>

      {questions.length === 0 ? (
        <Empty className="flex-1">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <BadgeQuestionMark className="w-16 h-16" />
            </EmptyMedia>
            <EmptyTitle>No Questions Yet</EmptyTitle>
            <EmptyDescription>
              You haven&apos;t created any questions yet. Get started by adding
              your first question/s.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <AddQuestion />
          </EmptyContent>
        </Empty>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {questions.map((q) => (
            <Item key={q.id} variant="muted">
              <ItemContent>
                <ItemTitle>{q.question}</ItemTitle>
                <ItemDescription>{q.answer}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="icon">
                  <Pencil />
                </Button>
                <Button size="icon">
                  <EyeOff />
                </Button>
              </ItemActions>
            </Item>
          ))}
        </div>
      )}
    </div>
  );
}

export default Questions;
