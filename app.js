class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <button onClick={() => window.location.reload()} className="btn btn-primary">Reload Page</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function LandingHero() {
  return (
    <div className="relative bg-white overflow-hidden min-h-[calc(100vh-64px)] flex items-center" data-name="landing-hero" data-file="app.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl tracking-tight font-extrabold text-[var(--text-main)] sm:text-6xl md:text-7xl mb-6">
            Intelligent Hiring <span className="text-[var(--accent-color)] block mt-2">Automation Ecosystem</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-[var(--text-muted)] sm:text-lg md:mt-5 md:text-xl md:max-w-2xl">
            The AI-powered Recruitment Copilot. Automate screening, calculate financial fit (25-30% hike analysis), and generate offers with human-in-the-loop precision.
          </p>
          <div className="mt-10 flex justify-center gap-4 sm:flex-row flex-col">
            <a href="login.html?type=hr" className="btn btn-primary px-8 py-4 text-base rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              <span className="icon-panel-left mr-2 text-lg"></span>
              HR Admin Dashboard
            </a>
            <a href="login.html?type=candidate" className="btn btn-secondary px-8 py-4 text-base rounded-lg border-2 hover:border-slate-300">
              <span className="icon-user mr-2 text-lg"></span>
              Candidate Portal
            </a>
          </div>
        </div>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="card p-6 border-t-4 border-t-[var(--accent-color)]">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
              <span className="icon-brain text-2xl text-[var(--accent-color)]"></span>
            </div>
            <h3 className="text-lg font-bold mb-2">AI Screening & Parsing</h3>
            <p className="text-[var(--text-muted)] text-sm">Semantic parsing of resumes and 5-question technical chatbot assessment.</p>
          </div>
          <div className="card p-6 border-t-4 border-t-[var(--success-color)]">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
              <span className="icon-wallet text-2xl text-[var(--success-color)]"></span>
            </div>
            <h3 className="text-lg font-bold mb-2">Financial Fit Filter</h3>
            <p className="text-[var(--text-muted)] text-sm">Predicts offer acceptance by matching current CTC with budget (25-30% hike sweet spot).</p>
          </div>
          <div className="card p-6 border-t-4 border-t-[var(--warning-color)]">
            <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center mb-4">
              <span className="icon-file-text text-2xl text-[var(--warning-color)]"></span>
            </div>
            <h3 className="text-lg font-bold mb-2">Automated Logistics</h3>
            <p className="text-[var(--text-muted)] text-sm">Self-service scheduling and one-click auto-populated offer letter generation.</p>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 opacity-50 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-slate-100 opacity-50 blur-3xl pointer-events-none"></div>
    </div>
  );
}

function App() {
  try {
    return (
      <div className="min-h-screen flex flex-col" data-name="app" data-file="app.js">
        <SharedHeader currentPath="index" />
        <main className="flex-grow">
          <LandingHero />
        </main>
        <footer className="bg-white border-t border-[var(--border-color)] py-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-[var(--text-muted)]">
            <p>&copy; 2026 IHAE Hackathon MVP. Built with Human-in-the-loop philosophy.</p>
          </div>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);