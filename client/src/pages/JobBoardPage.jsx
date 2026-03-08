import { useEffect, useState } from 'react';
import { api } from '../api/api';
import { useAuth } from '../context/AuthContext';

const JobBoardPage = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [jobForm, setJobForm] = useState({ title: '', company: '', location: '', description: '' });

  const loadJobs = () => api.get('/jobs').then((res) => setJobs(res.data));

  useEffect(() => {
    loadJobs();
  }, []);

  const postJob = async (e) => {
    e.preventDefault();
    await api.post('/jobs', jobForm);
    setJobForm({ title: '', company: '', location: '', description: '' });
    loadJobs();
  };

  const apply = async (id) => {
    await api.post(`/jobs/${id}/apply`);
    alert('Application submitted');
  };

  return (
    <div className="grid">
      {(user?.role === 'alumni' || user?.role === 'admin') && (
        <form onSubmit={postJob} className="card form">
          <h3>Post New Job</h3>
          <input placeholder="Title" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} required />
          <input placeholder="Company" value={jobForm.company} onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })} required />
          <input placeholder="Location" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} />
          <textarea placeholder="Description" value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} required />
          <button type="submit">Publish Job</button>
        </form>
      )}
      <section className="card">
        <h2>Job Board</h2>
        {jobs.map((job) => (
          <article key={job._id} className="job-item">
            <h4>{job.title}</h4>
            <p>{job.company} • {job.location}</p>
            <p>{job.description}</p>
            {user && user.role !== 'alumni' && <button onClick={() => apply(job._id)}>Apply</button>}
          </article>
        ))}
      </section>
    </div>
  );
};

export default JobBoardPage;
