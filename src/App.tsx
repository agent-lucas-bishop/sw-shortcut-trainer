import { useState, useMemo, useCallback, useEffect } from 'react';
import { inject } from '@vercel/analytics';
import { shortcuts, getShortcutsByDifficulty, type Category } from './data/shortcuts';
import { useProgress } from './hooks/useProgress';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { LearnMode } from './components/LearnMode';
import { DrillMode } from './components/DrillMode';
import { TestMode } from './components/TestMode';
import { Stats } from './components/Stats';
import './App.css';

inject();

type Mode = 'home' | 'learn' | 'drill' | 'test' | 'daily' | 'stats';

function useIsMobile() {
  const [m, setM] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return m;
}

export default function App() {
  const [mode, setMode] = useState<Mode>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'expert'>('beginner');
  const isMobile = useIsMobile();

  const { progress, recordAnswer, recordDailyChallenge, getAccuracy, getCategoryAccuracy, getTodayChallenge, resetProgress } = useProgress();

  const filtered = useMemo(() => {
    let pool = getShortcutsByDifficulty(difficulty);
    if (selectedCategory !== 'all') pool = pool.filter(s => s.category === selectedCategory);
    return pool;
  }, [difficulty, selectedCategory]);

  const handleSetMode = useCallback((m: Mode) => setMode(m), []);

  return (
    <div className="app">
      <div className="blueprint-grid" />
      <Header
        mode={mode}
        setMode={handleSetMode}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />
      <main className="main">
        {mode === 'home' && (
          <Home
            onSelectMode={handleSetMode}
            overallAccuracy={getAccuracy()}
            todayChallenge={getTodayChallenge()}
          />
        )}
        {mode === 'learn' && <LearnMode shortcuts={filtered} />}
        {mode === 'drill' && <DrillMode shortcuts={filtered} onRecord={recordAnswer} isMobile={isMobile} />}
        {mode === 'test' && <TestMode shortcuts={filtered} onRecord={recordAnswer} isMobile={isMobile} />}
        {mode === 'daily' && (
          getTodayChallenge() ? (
            <div className="daily-done">
              <h2>Daily Challenge Complete!</h2>
              <p>Score: {getTodayChallenge()!.score}/{getTodayChallenge()!.total}</p>
              <p>Come back tomorrow for a new challenge.</p>
            </div>
          ) : (
            <TestMode
              shortcuts={shortcuts}
              onRecord={recordAnswer}
              questionCount={10}
              isMobile={isMobile}
              onComplete={recordDailyChallenge}
              title="Daily Challenge"
            />
          )
        )}
        {mode === 'stats' && (
          <Stats
            getAccuracy={getAccuracy}
            getCategoryAccuracy={getCategoryAccuracy}
            progress={progress}
            onReset={resetProgress}
          />
        )}
      </main>
      <footer className="footer">
        <p>SOLIDWORKS® is a registered trademark of Dassault Systèmes. This tool is not affiliated with or endorsed by Dassault Systèmes.</p>
      </footer>
    </div>
  );
}
