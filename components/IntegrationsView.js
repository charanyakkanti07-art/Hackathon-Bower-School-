function IntegrationsView() {
  const [connected, setConnected] = React.useState(() => {
    return localStorage.getItem('hrCalendarConnected') === 'true';
  });

  const handleToggle = () => {
    const newState = !connected;
    setConnected(newState);
    localStorage.setItem('hrCalendarConnected', String(newState));
  };

  return (
    <div className="p-4 max-w-3xl animate-in fade-in" data-name="integrations-view" data-file="components/IntegrationsView.js">
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Calendar Integrations</h2>
        <p className="text-[var(--text-muted)] text-sm">
          Connect your calendar to allow the AI to automatically schedule interviews based on your real-time availability.
        </p>
      </div>

      <div className="space-y-4">
        {/* Google Calendar Card */}
        <div className="card p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
              <span className="icon-calendar text-2xl text-[var(--accent-color)]"></span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Google Calendar</h3>
              <p className="text-sm text-slate-500">Sync your Google Workspace calendar</p>
            </div>
          </div>
          <button 
            onClick={handleToggle}
            className={`btn ${connected ? 'bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600' : 'btn-primary'}`}
          >
            {connected ? (
              <><span className="icon-check mr-2"></span> Connected</>
            ) : (
              'Connect'
            )}
          </button>
        </div>

        {/* Outlook Card */}
        <div className="card p-5 flex items-center justify-between opacity-70">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
              <span className="icon-mail text-2xl text-blue-800"></span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Microsoft Outlook</h3>
              <p className="text-sm text-slate-500">Coming soon</p>
            </div>
          </div>
          <button className="btn bg-slate-100 text-slate-400 cursor-not-allowed" disabled>
            Connect
          </button>
        </div>
      </div>

      {connected && (
        <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100 flex gap-4 items-start">
          <span className="icon-info text-2xl text-[var(--accent-color)] mt-1"></span>
          <div>
            <h4 className="font-bold text-slate-800">Automated Scheduling Active</h4>
            <p className="text-sm text-slate-600 mt-1">
              Candidates who pass the AI screening will now automatically see your free/busy times and can book directly onto your calendar.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}