function PipelineBoard({ candidates }) {
  const [selectedCandidate, setSelectedCandidate] = React.useState(null);

  const stages = ['Applied', 'Screened', 'Interviewed', 'Offered'];
  
  const getHikeBadge = (hike) => {
    if (hike >= 25 && hike <= 35) {
      return <span className="badge badge-success" title="Ideal 25-30% hike range. High acceptance probability."><span className="icon-zap mr-1 text-[10px]"></span> High Fit ({hike}%)</span>;
    } else if (hike < 15) {
      return <span className="badge badge-warning" title="Low hike. Risk of offer rejection.">Risk ({hike}%)</span>;
    }
    return <span className="badge badge-info">Avg ({hike}%)</span>;
  };

  const handleGenerateOffer = (candidate) => {
    alert(`Generating offer letter for ${candidate.name} at expected CTC... (Simulated Action)`);
    setSelectedCandidate(null);
  };

  try {
    return (
      <div className="h-full" data-name="pipeline-board" data-file="components/PipelineBoard.js">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full">
          {stages.map(stage => {
            const stageCandidates = candidates.filter(c => c.stage === stage);
            return (
              <div key={stage} className="bg-slate-50 rounded-lg p-4 border border-slate-200 min-h-[500px]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-slate-700">{stage}</h3>
                  <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">{stageCandidates.length}</span>
                </div>
                
                <div className="space-y-3">
                  {stageCandidates.map(c => (
                    <div 
                      key={c.id} 
                      className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 cursor-pointer hover:border-[var(--accent-color)] hover:shadow-md transition-all"
                      onClick={() => setSelectedCandidate(c)}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="font-medium text-sm text-[var(--text-main)]">{c.name}</p>
                          <p className="text-xs text-[var(--text-muted)] truncate">{c.role}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-1">
                          <span className="icon-brain-circuit text-[var(--accent-color)] text-sm"></span>
                          <span className="text-xs font-bold text-slate-700">{c.score} ATS</span>
                        </div>
                        {getHikeBadge(c.hikePercentage)}
                      </div>
                    </div>
                  ))}
                  {stageCandidates.length === 0 && (
                    <div className="text-center p-4 border-2 border-dashed border-slate-200 rounded-lg">
                      <p className="text-xs text-slate-400">No candidates in this stage</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for Candidate Details & Offer Generation */}
        {selectedCandidate && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-lg w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-6 border-b border-slate-100 flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <img src={selectedCandidate.avatar} className="w-16 h-16 rounded-full border-2 border-white shadow-sm" />
                  <div>
                    <h2 className="text-xl font-bold">{selectedCandidate.name}</h2>
                    <p className="text-[var(--text-muted)]">{selectedCandidate.role}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedCandidate(null)} className="text-slate-400 hover:text-slate-600">
                  <span className="icon-x text-xl"></span>
                </button>
              </div>
              
              <div className="p-6 bg-slate-50">
                <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">Financial Fit Analysis</h4>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white p-3 rounded-md border border-slate-200">
                    <p className="text-xs text-slate-500">Current CTC</p>
                    <p className="font-bold">${selectedCandidate.ctcCurrent.toLocaleString()}</p>
                  </div>
                  <div className="bg-white p-3 rounded-md border border-slate-200 relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-1 h-full ${selectedCandidate.hikePercentage >= 25 ? 'bg-[var(--success-color)]' : 'bg-[var(--warning-color)]'}`}></div>
                    <p className="text-xs text-slate-500">Potential Hike</p>
                    <p className="font-bold flex items-center gap-1">
                      {selectedCandidate.hikePercentage}%
                      {selectedCandidate.hikePercentage >= 25 && <span className="icon-trending-up text-[var(--success-color)] text-sm"></span>}
                    </p>
                  </div>
                </div>

                <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">AI Extracted Skills</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedCandidate.skills.map(s => (
                    <span key={s} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-md">{s}</span>
                  ))}
                </div>

                {selectedCandidate.stage === 'Interviewed' && (
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <button 
                      onClick={() => handleGenerateOffer(selectedCandidate)}
                      className="btn w-full bg-green-600 hover:bg-green-700 text-white py-3 shadow-md"
                    >
                      <span className="icon-file-signature mr-2"></span>
                      One-Click Generate Offer Letter
                    </button>
                    <p className="text-xs text-center text-slate-500 mt-2">Auto-populates template with {selectedCandidate.hikePercentage}% hike salary.</p>
                  </div>
                )}
                
                {selectedCandidate.stage === 'Screened' && (
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <div className="bg-amber-50 border border-amber-200 p-3 rounded-md mb-3 flex items-start gap-2">
                      <span className="icon-calendar-clock text-amber-600 mt-0.5"></span>
                      <div>
                        <p className="text-xs font-bold text-amber-800">Pending Schedule Confirmation</p>
                        <p className="text-xs text-amber-700 mt-1">Candidate requested: Tomorrow, 10:00 AM</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        alert(`Interview confirmed for ${selectedCandidate.name}! Invite sent to candidate.`);
                        setSelectedCandidate(null);
                      }}
                      className="btn w-full btn-primary py-3 shadow-md"
                    >
                      <span className="icon-calendar-check mr-2"></span>
                      Confirm Interview Time
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('PipelineBoard error:', error);
    return null;
  }
}