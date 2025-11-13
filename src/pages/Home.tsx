import AddQuestion from "@/components/AddQuestion";
import { Button } from "@/components/ui/button";
import { EyeIcon, ListCheckIcon } from "lucide-react";
import { Link } from "react-router";

function Home() {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
        Quiziz
      </h1>
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight text-muted-foreground">
        create quizzes with iz (ease)
      </h3>
      <div className="mt-4 flex item-center gap-4">
        <AddQuestion />
        <Button variant="secondary" asChild>
          <Link to="/questions">
            <EyeIcon />
            View Questions
          </Link>
        </Button>
        <Button asChild>
          <Link to="/quiz">
            <ListCheckIcon />
            Start Quiz
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default Home;
