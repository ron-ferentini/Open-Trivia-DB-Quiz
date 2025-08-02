import { Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import QuestionForm from './components/QuestionForm';
import ResultsSection from './components/ResultsSection';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/question-form" element={<QuestionForm />} />
        <Route path="/results-section" element={<ResultsSection />} />
      </Routes>
    </>
  );
}

export default App;