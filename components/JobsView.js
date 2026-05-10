function JobsView() {
  const [jobs, setJobs] = React.useState([
    { id: 1, title: 'Senior Frontend Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', candidates: 42, status: 'Active' },
    { id: 2, title: 'Product Marketing Manager', department: 'Marketing', location: 'New York, NY', type: 'Full-time', candidates: 18, status: 'Active' },
    { id: 3, title: 'Data Scientist', department: 'Data', location: 'San Francisco, CA', type: 'Contract', candidates: 29, status: 'Active' }
  ]);
  const [isCreating, setIsCreating] = React.useState(false);

  const handleCreateJob = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newJob = {
      id: Date.now(),
      title: formData.get('title'),
      department: formData.get('department'),
      location: formData.get('location'),
      type: formData.get('type'),
      candidates: 0,
      status: 'Active'
    };
    setJobs([newJob, ...jobs]);
    setIsCreating(false);
  };

  try {
    if (isCreating) {
      return (
        <div className="animate-in fade-in duration-300" data-name="jobs-create" data-file="components/JobsView.js">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-1">Create New Job Posting</h2>
              <p className="text-[var(--text-muted)] text-sm">Define role requirements and AI screening parameters.</p>
            </div>
            <button onClick={() => setIsCreating(false)} className="btn btn-secondary">
              Cancel
            </button>
          </div>

          <form onSubmit={handleCreateJob} className="max-w-3xl space-y-6">
            <div className="card p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                  <input type="text" name="title" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]" placeholder="e.g. Senior Software Engineer" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                  <select name="department" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]">
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Data">Data</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                  <input type="text" name="location" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]" placeholder="e.g. Remote, New York, NY" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Employment Type</label>
                  <select name="type" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]">
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Maximum Budget (CTC)</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">$</span>
                    <input type="number" name="budget" required className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]" placeholder="150000" />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Job Description & AI Context</label>
                <textarea rows="4" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]" placeholder="Describe the role... (This will be used to configure the AI screener)"></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Required Skills (Comma separated)</label>
                <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]" placeholder="React, Node.js, TypeScript" />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setIsCreating(false)} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <span className="icon-plus mr-2"></span>
                Create Job Posting
              </button>
            </div>
          </form>
        </div>
      );
    }

    return (
      <div className="animate-in fade-in duration-300" data-name="jobs-list" data-file="components/JobsView.js">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Active Jobs</h2>
            <p className="text-[var(--text-muted)] text-sm">Manage open positions and track candidate volume.</p>
          </div>
          <button onClick={() => setIsCreating(true)} className="btn btn-primary">
            <span className="icon-plus mr-2"></span>
            Create New Job
          </button>
        </div>

        <div className="bg-white border border-[var(--border-color)] rounded-xl overflow-hidden">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Candidates</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">{job.title}</div>
                    <div className="text-sm text-slate-500">{job.department} • {job.type} • {job.location}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <span className="icon-users text-slate-400"></span>
                      {job.candidates} pipeline
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-[var(--accent-color)] hover:text-blue-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Close</button>
                  </td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                    No active jobs found. Create one to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('JobsView error:', error);
    return null;
  }
}