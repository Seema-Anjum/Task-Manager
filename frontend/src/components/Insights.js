import { useEffect, useState } from "react";
import "./insights.css";

const Insights = () => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch("http://localhost:3000/insights");
        if (!res.ok) throw new Error("Failed to fetch insights");
        const data = await res.json();
        setInsights(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (loading) return <p>Loading insights...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!insights) return <p>No insights available.</p>;

  const { metrics, insight } = insights;

  return (
    <div className="insights-container">
      <h2> Task Insights Dashboard</h2>

      <div className="metrics-card">
        <p><strong>Open Tasks:</strong> {metrics.totalOpen}</p>
        <p><strong>Due Soon (7 days):</strong> {metrics.dueSoonCount}</p>
      </div>

      <h3>Priority Distribution</h3>
      <table className="insights-table">
        <thead>
          <tr>
            <th>Priority</th>
            <th>Count</th>
          </tr>
        </thead>
        <tbody>
          {metrics.priorityDistribution.map((p) => (
            <tr key={p.priority}>
              <td>{p.priority}</td>
              <td>{p.count}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="insight-summary">
        <h3> AI Summary</h3>
        <p>{insight}</p>
      </div>
    </div>
  );
};

export default Insights;
