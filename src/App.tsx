import { navOptions } from './constants/Navigation';
import { Link, Route, Routes, useLocation } from 'react-router';

function App() {
  const location = useLocation();

  return (
    <div className="w-full h-screen text-white flex flex-col overflow-hidden bg-brand-dark">
      <header className="w-full fixed bottom-0 left-0 z-50 bg-zinc-800 border-t border-zinc-700 lg:static lg:top-0 lg:border-t-0 lg:border-b shadow-lg">
        <nav className="max-w-7xl mx-auto flex flex-row items-center justify-around lg:justify-center lg:gap-8">
          {navOptions.map(op => {
            const Icon = op.Icon;
            const isActive = location.pathname === op.path;

            return (
              <Link
                key={op.path}
                className={`
                  flex flex-col lg:flex-row items-center justify-center gap-1 px-2 lg:gap-2 
                  flex-1 lg:flex-none py-3 lg:py-5 cursor-pointer transition-all duration-300
                  ${isActive 
                    ? "text-violet-500 lg:border-b-2 lg:border-violet-600 lg:bg-violet-600/10" 
                    : "text-zinc-400 hover:text-white"
                  }
                `}
                to={op.path}
              >
                <Icon className={`${isActive ? "scale-110" : "scale-100"} transition-transform`} />
                <span className="text-[10px] lg:text-base font-medium">{op.name}</span>
              </Link>
            )
          })}
        </nav>
      </header>

      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-20 lg:pb-0">
        <Routes>
          {navOptions.map(route => {
            const Element = route.page;
            return (
              <Route
                key={route.path}
                element={<Element />}
                path={route.path}
              />
            )
          })}
        </Routes>
      </main>
    </div>
  );
}

export default App;