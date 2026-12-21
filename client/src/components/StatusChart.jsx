import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const colors = ['#6574dc', '#38a8a0', '#e7a443', '#4d9b73', '#df727a'];
const statuses = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export default function StatusChart({ counts }) {
  const data = statuses.map((name) => ({ name, value: counts[name] ?? 0 }));
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="panel chart-panel" aria-labelledby="status-chart-title">
      <div className="panel-heading">
        <div>
          <h2 id="status-chart-title">Application status</h2>
          <p>How your applications are progressing</p>
        </div>
      </div>
      {total === 0 ? (
        <div className="chart-empty">Add an application to see your progress here.</div>
      ) : (
        <div className="chart-content">
          <div className="chart-wrap" role="img" aria-label="Application status distribution chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="67%"
                  outerRadius="91%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center"><strong>{total}</strong><span>Total</span></div>
          </div>
          <ul className="chart-legend">
            {data.map((item, index) => (
              <li key={item.name}>
                <span><i style={{ backgroundColor: colors[index] }} />{item.name}</span>
                <strong>{item.value}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
