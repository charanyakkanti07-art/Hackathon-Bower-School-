function SharedHeader({ currentPath }) {
  try {
    return (
      <header className="bg-white border-b border-[var(--border-color)] sticky top-0 z-50" data-name="shared-header" data-file="components/SharedHeader.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <a href="index.html" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded bg-[var(--primary-color)] flex items-center justify-center group-hover:bg-[var(--accent-color)] transition-colors">
                  <span className="icon-network text-white text-lg"></span>
                </div>
                <span className="font-bold text-xl tracking-tight text-[var(--primary-color)]">IHAE</span>
              </a>
            </div>
            
            <nav className="flex space-x-4">
              <a 
                href="dashboard.html" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentPath === 'dashboard' || (currentPath === 'login' && window.location.search.includes('type=hr')) ? 'bg-slate-100 text-[var(--accent-color)]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              >
                HR Dashboard
              </a>
              <a 
                href="portal.html" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentPath === 'portal' || (currentPath === 'login' && window.location.search.includes('type=candidate')) ? 'bg-slate-100 text-[var(--accent-color)]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
              >
                Candidate Portal
              </a>
            </nav>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('SharedHeader error:', error);
    return null;
  }
}