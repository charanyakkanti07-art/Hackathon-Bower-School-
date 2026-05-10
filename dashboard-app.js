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
        <div className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Dashboard Error</h1>
          <button onClick={() => window.location.reload()} className="btn btn-primary">Reload Page</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function DashboardApp() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('pipeline');
  const [candidates, setCandidates] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (sessionStorage.getItem('isHrAuthenticated') !== 'true') {
      window.location.href = 'login.html?type=hr';
      return;
    }
    setIsAuthenticated(true);
    fetchCandidates().then(data => {
      setCandidates(data);
      setLoading(false);
    });
  }, []);

  if (!isAuthenticated) return null;

  try {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-color)]" data-name="dashboard-app" data-file="dashboard-app.js">
        <SharedHeader currentPath="dashboard" />
        
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-main)]">Recruitment Copilot Dashboard</h1>
              <p className="text-sm text-[var(--text-muted)] mt-1">Manage pipeline, view AI recommendations, and generate offers.</p>
            </div>
            
            <div className="flex bg-white rounded-lg border border-[var(--border-color)] p-1 shadow-sm">
              <button 
                onClick={() => setActiveTab('jobs')}
                className={`px-4 py-2 text-sm font-medium rounded-md flex items-center ${activeTab === 'jobs' ? 'bg-[var(--accent-color)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
              >
                <span className="icon-briefcase mr-2"></span>
                Jobs
              </button>
              <button 
                onClick={() => setActiveTab('pipeline')}
                className={`px-4 py-2 text-sm font-medium rounded-md flex items-center ${activeTab === 'pipeline' ? 'bg-[var(--accent-color)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
              >
                <span className="icon-list mr-2"></span>
                Pipeline
              </button>
              <button 
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 text-sm font-medium rounded-md flex items-center ${activeTab === 'analytics' ? 'bg-[var(--accent-color)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
              >
                <span className="icon-chart-pie mr-2"></span>
                Bias Audit
              </button>
              <button 
                onClick={() => setActiveTab('integrations')}
                className={`px-4 py-2 text-sm font-medium rounded-md flex items-center ${activeTab === 'integrations' ? 'bg-[var(--accent-color)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
              >
                <span className="icon-plug mr-2"></span>
                Integrations
              </button>
            </div>
          </div>

          {/* Metrics summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="card p-4 flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                <span className="icon-users text-[var(--accent-color)]"></span>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] font-medium uppercase">Total Sourced</p>
                <p className="text-2xl font-bold">142</p>
              </div>
            </div>
            <div className="card p-4 flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4">
                <span className="icon-badge-check text-[var(--success-color)]"></span>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] font-medium uppercase">High Fit (25-30% Hike)</p>
                <p className="text-2xl font-bold">18</p>
              </div>
            </div>
            <div className="card p-4 flex items-center">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-4">
                <span className="icon-bot text-purple-600"></span>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] font-medium uppercase">AI Screened</p>
                <p className="text-2xl font-bold">89</p>
              </div>
            </div>
            <div className="card p-4 flex items-center">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mr-4">
                <span className="icon-clock text-[var(--warning-color)]"></span>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)] font-medium uppercase">Time Saved</p>
                <p className="text-2xl font-bold">48 hrs</p>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="bg-white rounded-xl shadow-sm border border-[var(--border-color)] p-6 min-h-[600px]">
            {loading ? (
              <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-slate-200 border-t-[var(--accent-color)]"></div>
              </div>
            ) : activeTab === 'jobs' ? (
              <JobsView />
            ) : activeTab === 'pipeline' ? (
              <PipelineBoard candidates={candidates} />
            ) : activeTab === 'analytics' ? (
              <BiasAuditChart />
            ) : (
              <IntegrationsView />
            )}
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('DashboardApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardApp />
  </ErrorBoundary>
);