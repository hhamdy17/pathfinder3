import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import ModelPage from './pages/ModelPage.jsx';
import ProgrammesPage from './pages/ProgrammesPage.jsx';
import ForUniversitiesPage from './pages/ForUniversitiesPage.jsx';
import IntakePage from './pages/IntakePage.jsx';
import TraitLabAssessment from './pages/TraitLabAssessment.jsx';
import AIM23Assessment from './pages/AIM23Assessment.jsx';
import CognitiveAssessment from './pages/CognitiveAssessment.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import ReportPage from './pages/ReportPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/model" element={<ModelPage />} />
      <Route path="/programmes" element={<ProgrammesPage />} />
      <Route path="/for-universities" element={<ForUniversitiesPage />} />
      <Route path="/assessment" element={<IntakePage />} />
      <Route path="/assessment/traitlab" element={<TraitLabAssessment />} />
      <Route path="/assessment/aim23" element={<AIM23Assessment />} />
      <Route path="/assessment/cognitive" element={<CognitiveAssessment />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/report/:programmeId" element={<ReportPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
