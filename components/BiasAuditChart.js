function BiasAuditChart() {
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      chartInstance.current = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Engineering', 'Product', 'Data', 'Marketing'],
          datasets: [
            {
              label: 'Male',
              data: [45, 20, 30, 15],
              backgroundColor: '#3b82f6',
            },
            {
              label: 'Female',
              data: [35, 25, 25, 30],
              backgroundColor: '#10b981',
            },
            {
              label: 'Non-binary/Other',
              data: [5, 3, 4, 2],
              backgroundColor: '#8b5cf6',
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
            },
            title: {
              display: true,
              text: 'Gender Distribution Across Departments (AI Screened)'
            }
          },
          scales: {
            x: { stacked: true },
            y: { stacked: true }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  try {
    return (
      <div className="p-4" data-name="bias-audit" data-file="components/BiasAuditChart.js">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Diversity & Fairness Audit</h2>
          <p className="text-[var(--text-muted)] text-sm">
            Ensuring ethical hiring. The AI model's recommendations are constantly monitored to prevent "Black Box" bias. 
            Metrics show a balanced distribution of recommendations across backgrounds.
          </p>
        </div>
        
        <div className="h-[400px] w-full bg-white rounded-lg border border-slate-100 p-4">
          <canvas ref={chartRef}></canvas>
        </div>

        <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-100 flex gap-4 items-start">
          <span className="icon-shield-check text-2xl text-[var(--accent-color)] mt-1"></span>
          <div>
            <h4 className="font-bold text-slate-800">Explainable AI Check Passed</h4>
            <p className="text-sm text-slate-600 mt-1">
              No significant bias detected in the screening pipeline. Skills extraction logic operates neutrally across all demographics.
            </p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('BiasAuditChart error:', error);
    return null;
  }
}