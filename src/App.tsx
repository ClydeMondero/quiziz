import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Questions from "./pages/Questions";
import Quiz from "./pages/Quiz";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/quiz" element={<Quiz />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
