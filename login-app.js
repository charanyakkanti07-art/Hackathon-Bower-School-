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
          <h1 className="text-2xl font-bold mb-4">Login Error</h1>
          <button onClick={() => window.location.reload()} className="btn btn-primary">Reload Page</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function LoginApp() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialRole = urlParams.get('type') === 'candidate' ? 'candidate' : 'hr';
  
  const [role, setRole] = React.useState(initialRole);
  const [email, setEmail] = React.useState(initialRole === 'hr' ? 'hr@ihae.com' : 'candidate@ihae.com');
  const [password, setPassword] = React.useState(initialRole === 'hr' ? 'hr123' : 'cand123');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleRoleSwitch = (newRole) => {
    setRole(newRole);
    setError('');
    if (newRole === 'hr') {
      setEmail('hr@ihae.com');
      setPassword('hr123');
      // Update URL without reloading
      window.history.replaceState({}, '', '?type=hr');
    } else {
      setEmail('candidate@ihae.com');
      setPassword('cand123');
      window.history.replaceState({}, '', '?type=candidate');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Mock authentication check
    setTimeout(() => {
      if (role === 'hr') {
        if (email === 'newhr@ihae.com' && password === 'hr123') {
          setError('Access Denied: Your HR account is currently pending approval by the Admin.');
          setLoading(false);
        } else if (email === 'hr@ihae.com' && password === 'hr123') {
          sessionStorage.setItem('isHrAuthenticated', 'true');
          window.location.href = 'dashboard.html';
        } else {
          setError('Invalid email or password. Please use the HR demo credentials.');
          setLoading(false);
        }
      } else {
        if (email === 'candidate@ihae.com' && password === 'cand123') {
          sessionStorage.setItem('isCandidateAuthenticated', 'true');
          window.location.href = 'portal.html';
        } else {
          setError('Invalid email or password. Please use the Candidate demo credentials.');
          setLoading(false);
        }
      }
    }, 800);
  };

  try {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-color)]" data-name="login-app" data-file="login-app.js">
        <SharedHeader currentPath="login" />
        
        <main className="flex-grow flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-[var(--primary-color)] flex items-center justify-center mx-auto mb-4">
                <span className={role === 'hr' ? "icon-network text-white text-2xl" : "icon-user text-white text-2xl"}></span>
              </div>
              <h2 className="text-2xl font-bold text-[var(--text-main)]">
                {role === 'hr' ? 'HR Admin Login' : 'Candidate Login'}
              </h2>
              <p className="text-[var(--text-muted)] text-sm mt-2">
                {role === 'hr' ? 'Sign in to access the recruitment dashboard.' : 'Sign in to access your application portal.'}
              </p>
            </div>

            {/* Role Switcher Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => handleRoleSwitch('hr')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                  role === 'hr' ? 'bg-white text-[var(--accent-color)] shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                HR Admin
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('candidate')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                  role === 'candidate' ? 'bg-white text-[var(--accent-color)] shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Candidate
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-md text-sm flex items-start gap-2">
                <span className="icon-circle-alert mt-0.5"></span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="icon-mail text-slate-400"></span>
                  </div>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5 border px-3" 
                    placeholder={role === 'hr' ? "hr@ihae.com" : "candidate@ihae.com"}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="icon-lock text-slate-400"></span>
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5 border px-3" 
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-md border border-blue-100 mt-2">
                <p className="text-xs text-blue-800 font-medium mb-2">Demo Credentials:</p>
                {role === 'hr' ? (
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-blue-800 font-semibold">1. Approved Account</p>
                      <p className="text-xs text-blue-600">Email: <strong>hr@ihae.com</strong> | Pass: <strong>hr123</strong></p>
                    </div>
                    <div>
                      <p className="text-xs text-blue-800 font-semibold">2. Pending Admin Approval</p>
                      <p className="text-xs text-blue-600">Email: <strong>newhr@ihae.com</strong> | Pass: <strong>hr123</strong></p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs text-blue-600">Email: <strong>candidate@ihae.com</strong></p>
                    <p className="text-xs text-blue-600">Password: <strong>cand123</strong></p>
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn btn-primary w-full py-2.5 mt-2 flex justify-center items-center gap-2"
              >
                {loading ? (
                  <span className="icon-loader animate-spin"></span>
                ) : (
                  <span className="icon-log-in"></span>
                )}
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('LoginApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <LoginApp />
  </ErrorBoundary>
);