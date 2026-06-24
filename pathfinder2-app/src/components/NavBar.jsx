import { Link, useLocation } from 'react-router-dom';

export default function NavBar({ dark = false }) {
  const location = useLocation();
  const isResults = location.pathname.startsWith('/results') || location.pathname.startsWith('/report') || location.pathname.startsWith('/assessment');

  return (
    <header className={`sticky top-0 z-50 ${dark ? 'bg-ink' : 'bg-paper/90 backdrop-blur-sm'} border-b ${dark ? 'border-white/10' : 'border-line'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <span className="text-white text-[11px] font-bold">PF</span>
          </div>
          <span className={`font-display text-[17px] ${dark ? 'text-paper' : 'text-ink'}`}>PathFinder</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-[13px]">
          <Link to="/model" className={dark ? 'text-paper/70 hover:text-paper' : 'text-slate-500 hover:text-ink'}>The Model</Link>
          <Link to="/programmes" className={dark ? 'text-paper/70 hover:text-paper' : 'text-slate-500 hover:text-ink'}>Programmes</Link>
          <Link to="/for-universities" className={dark ? 'text-paper/70 hover:text-paper' : 'text-slate-500 hover:text-ink'}>For Universities</Link>
        </nav>
        {!isResults && (
          <Link
            to="/assessment"
            className="text-[13px] font-medium px-4 py-2 rounded-full bg-brand-500 text-white hover:bg-brand-600 transition-colors"
          >
            Start assessment
          </Link>
        )}
      </div>
    </header>
  );
}
