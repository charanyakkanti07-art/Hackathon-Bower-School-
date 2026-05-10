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
          <h1 className="text-2xl font-bold mb-4">Portal Error</h1>
          <button onClick={() => window.location.reload()} className="btn btn-primary">Reload Page</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function PortalApp() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [step, setStep] = React.useState('upload'); // upload, processing, chat, schedule, awaiting, rejected
  const [file, setFile] = React.useState(null);
  const [ctc, setCtc] = React.useState('');
  const [atsScore, setAtsScore] = React.useState(0);
  const [scheduleState, setScheduleState] = React.useState('selecting');
  const [toasts, setToasts] = React.useState([]);

  const addToast = (msg, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message: msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  React.useEffect(() => {
    if (sessionStorage.getItem('isCandidateAuthenticated') !== 'true') {
      window.location.href = 'login.html?type=candidate';
      return;
    }
    setIsAuthenticated(true);
  }, []);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file || !ctc) return alert('Please upload resume and enter current CTC');
    
    setStep('processing');
    setTimeout(() => {
      // Simulate an ATS score between 60 and 95
      const mockScore = Math.floor(Math.random() * 36) + 60;
      setAtsScore(mockScore);
      setStep('chat');
    }, 2500); // Simulate AI parsing
  };

  if (!isAuthenticated) return null;

  try {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-color)]" data-name="portal-app" data-file="portal-app.js">
        <SharedHeader currentPath="portal" />
        
        <main className="flex-grow flex items-center justify-center p-4">
          {/* Toast Notifications */}
          <div className="fixed bottom-4 right-4 space-y-2 z-50">
            {toasts.map(toast => (
              <div key={toast.id} className="flex items-center gap-3 bg-white border border-slate-200 shadow-xl rounded-lg p-4 animate-in slide-in-from-right duration-300 min-w-[300px]">
                <span className={`text-xl ${toast.type === 'success' ? 'icon-circle-check text-green-500' : 'icon-info text-blue-500'}`}></span>
                <p className="text-sm font-medium text-slate-700">{toast.message}</p>
              </div>
            ))}
          </div>

          <div className="w-full max-w-2xl">
            
            {/* Progress Stepper */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {['upload', 'processing', 'chat', 'schedule', 'awaiting'].map((s, idx) => {
                  const steps = ['upload', 'processing', 'chat', 'schedule', 'awaiting'];
                  const currentIndex = steps.indexOf(step);
                  const isPast = idx < currentIndex;
                  const isCurrent = idx === currentIndex;
                  
                  return (
                    <div key={s} className="flex flex-col items-center flex-1 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 
                        ${isPast ? 'bg-[var(--success-color)] text-white' : 
                          isCurrent ? 'bg-[var(--accent-color)] text-white ring-4 ring-blue-100' : 'bg-slate-200 text-slate-500'}`}>
                        {isPast ? <span className="icon-check text-lg"></span> : idx + 1}
                      </div>
                      <span className={`text-xs mt-2 font-medium text-center px-1 ${isCurrent ? 'text-[var(--accent-color)]' : 'text-[var(--text-muted)]'}`}>
                        {s === 'awaiting' ? 'HR Review' : s.charAt(0).toUpperCase() + s.slice(1)}
                      </span>
                      {idx < 4 && (
                        <div className={`absolute top-4 left-1/2 w-full h-[2px] -z-0
                          ${idx < currentIndex ? 'bg-[var(--success-color)]' : 'bg-slate-200'}`}></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card p-6 md:p-8 shadow-lg">
              
              {step === 'upload' && (
                <div className="animate-in fade-in zoom-in duration-300">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-[var(--text-main)] mb-2">Welcome to Your Application</h2>
                    <p className="text-[var(--text-muted)] text-sm">Upload your resume and provide basic details to start the AI screening process.</p>
                  </div>
                  
                  <form onSubmit={handleUpload} className="space-y-6">
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer"
                         onClick={() => document.getElementById('resume-upload').click()}>
                      <input type="file" id="resume-upload" className="hidden" onChange={(e) => setFile(e.target.files[0])} accept=".pdf,.doc,.docx" />
                      <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                        <span className="icon-cloud-upload text-2xl text-[var(--accent-color)]"></span>
                      </div>
                      {file ? (
                        <p className="font-medium text-[var(--accent-color)]">{file.name}</p>
                      ) : (
                        <>
                          <p className="font-medium text-slate-700">Click to upload or drag and drop</p>
                          <p className="text-xs text-slate-500 mt-1">PDF, DOCX up to 5MB</p>
                        </>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Current CTC (in LPA/USD)</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <span className="text-slate-500 sm:text-sm">$</span>
                        </div>
                        <input 
                          type="number" 
                          value={ctc}
                          onChange={(e) => setCtc(e.target.value)}
                          className="focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] block w-full pl-7 pr-12 sm:text-sm border-slate-300 rounded-md py-3 border px-4" 
                          placeholder="e.g. 85000"
                          required
                        />
                      </div>
                      <p className="text-xs text-slate-500 mt-1">We use this to ensure our offer aligns with your expectations.</p>
                    </div>

                    <button type="submit" className="btn btn-primary w-full py-3 text-base">
                      Start AI Screening <span className="icon-arrow-right ml-2"></span>
                    </button>
                  </form>
                </div>
              )}

              {step === 'processing' && (
                <div className="py-12 text-center animate-in fade-in duration-300">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-[var(--accent-color)] mb-4"></div>
                  <h3 className="text-xl font-bold mb-2">Analyzing Profile...</h3>
                  <p className="text-sm text-[var(--text-muted)]">Parsing semantic skills and masking PII for blind screening.</p>
                </div>
              )}

              {step === 'chat' && (
                <div className="animate-in slide-in-from-right duration-300">
                  <Chatbot 
                    atsScore={atsScore} 
                    onComplete={(status) => {
                      if (status === 'rejected') setStep('rejected');
                      else setStep('schedule');
                    }} 
                  />
                </div>
              )}

              {step === 'rejected' && (
                <div className="py-12 text-center animate-in zoom-in duration-300">
                  <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
                    <span className="icon-circle-x text-4xl text-red-500"></span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Application Update</h2>
                  <p className="text-[var(--text-muted)] mb-6">Thank you for your interest. Unfortunately, your initial resume ATS score ({atsScore}/100) does not meet the minimum requirements for this role at this time.</p>
                  
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg inline-block mb-8">
                    <p className="text-sm font-medium text-slate-700">Status: <span className="text-red-600">Not Selected</span></p>
                  </div>

                  <div className="flex justify-center gap-4">
                    <a href="index.html" className="btn btn-secondary">
                      <span className="icon-house mr-2"></span> Back to Home
                    </a>
                    <button onClick={() => window.location.reload()} className="btn btn-primary">
                      <span className="icon-rotate-cw mr-2"></span> Try Another Role
                    </button>
                  </div>
                </div>
              )}

              {step === 'schedule' && (
                <div className="py-8 animate-in zoom-in duration-300">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                      <span className="icon-calendar-days text-3xl text-[var(--accent-color)]"></span>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Select Preferred Interview Time</h2>
                    <p className="text-[var(--text-muted)] mb-6">You've passed the initial AI screening! Please select an available time for a final culture-fit round. This will be sent to HR for confirmation.</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8 text-left">
                      {['Tomorrow, 10:00 AM', 'Tomorrow, 2:30 PM', 'Thursday, 11:00 AM', 'Friday, 4:00 PM'].map(slot => (
                        <button key={slot} className="p-3 border rounded-lg hover:border-[var(--accent-color)] hover:bg-blue-50 focus:ring-2 focus:ring-[var(--accent-color)] transition-colors">
                          <span className="icon-clock text-sm mr-2 text-slate-500"></span>
                          <span className="font-medium text-sm">{slot}</span>
                        </button>
                      ))}
                    </div>

                    <button 
                      className="btn btn-primary w-full py-3 flex justify-center items-center gap-2" 
                      onClick={() => {
                        setScheduleState('confirming');
                        setTimeout(() => {
                          setStep('awaiting');
                          addToast('Interview request sent to HR', 'success');
                        }, 1000);
                      }}
                      disabled={scheduleState === 'confirming'}
                    >
                      {scheduleState === 'confirming' ? (
                        <><span className="icon-loader animate-spin"></span> Sending to HR...</>
                      ) : (
                        'Request Schedule'
                      )}
                    </button>
                  </div>
                </div>
              )}

              {step === 'awaiting' && (
                <div className="py-12 text-center animate-in zoom-in duration-300">
                  <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
                    <span className="icon-clock text-4xl text-[var(--accent-color)]"></span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Schedule Request Sent</h2>
                  <p className="text-[var(--text-muted)] mb-6">Your requested interview time and AI screening results have been forwarded to the HR team. We will review your profile and confirm the schedule soon.</p>
                  
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg inline-block">
                    <p className="text-sm font-medium text-slate-700">Status: <span className="text-amber-600">Pending HR Confirmation</span></p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('PortalApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <PortalApp />
  </ErrorBoundary>
);