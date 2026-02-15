import { type Category, categories } from '../data/shortcuts';

type Mode = 'home' | 'learn' | 'drill' | 'test' | 'daily' | 'stats';

interface Props {
  mode: Mode;
  setMode: (m: Mode) => void;
  selectedCategory: Category | 'all';
  setSelectedCategory: (c: Category | 'all') => void;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  setDifficulty: (d: 'beginner' | 'intermediate' | 'expert') => void;
}

export function Header({ mode, setMode, selectedCategory, setSelectedCategory, difficulty, setDifficulty }: Props) {
  return (
    <header className="header">
      <div className="header-top">
        <h1 onClick={() => setMode('home')} style={{ cursor: 'pointer' }}>
          <span className="logo-sw">SOLIDWORKS</span> Shortcut Trainer
        </h1>
      </div>
      {mode !== 'home' && (
        <div className="header-controls">
          <div className="control-group">
            <label>Category</label>
            <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value as Category | 'all')}>
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="control-group">
            <label>Difficulty</label>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value as 'beginner' | 'intermediate' | 'expert')}>
              <option value="beginner">Beginner (20)</option>
              <option value="intermediate">Intermediate (50)</option>
              <option value="expert">Expert (All)</option>
            </select>
          </div>
          <button className="btn btn-ghost" onClick={() => setMode('home')}>← Back</button>
        </div>
      )}
    </header>
  );
}
