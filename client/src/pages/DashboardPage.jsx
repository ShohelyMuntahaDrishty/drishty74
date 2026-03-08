import { useEffect, useState } from 'react';
import { api } from '../api/api';

const DashboardPage = () => {
  const [alumni, setAlumni] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [connections, setConnections] = useState([]);

  useEffect(() => {
    api.get('/profile/recent-alumni').then((res) => setAlumni(res.data));
    api.get('/jobs').then((res) => setJobs(res.data.slice(0, 5)));
    api.get('/connections/suggested/list').then((res) => setConnections(res.data)).catch(() => {});
  }, []);

  return (
    <div className="grid">
      <section className="card">
        <h3>Recent Alumni</h3>
        {alumni.map((a) => (
          <p key={a._id}>{a.name} - {a.company || 'Open to work'}</p>
        ))}
      </section>
      <section className="card">
        <h3>Latest Job Posts</h3>
        {jobs.map((job) => (
          <p key={job._id}>{job.title} @ {job.company}</p>
        ))}
      </section>
      <section className="card">
        <h3>Suggested Connections</h3>
        {connections.map((c) => (
          <p key={c._id}>{c.name} - {c.role}</p>
        ))}
      </section>
    </div>
  );
};

export default DashboardPage;
