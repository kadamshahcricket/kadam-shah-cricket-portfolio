import './App.css';
import { Route, Routes } from 'react-router';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ITExperiencePage from './pages/ITExperiencePage';
import About from './sections/About';
import PlayingCareer from './sections/PlayingCareer';
import Achievements from './sections/Achievements';
import Coaching from './sections/Coaching';
import CricketIndustry from './sections/CricketIndustry';
import Contact from './sections/Contact';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="playing-career" element={<PlayingCareer />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="coaching" element={<Coaching />} />
        <Route path="cricket-industry" element={<CricketIndustry />} />
        <Route path="it-experience" element={<ITExperiencePage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
