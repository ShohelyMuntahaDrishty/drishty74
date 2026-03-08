import { useEffect, useState } from 'react';
import { api } from '../api/api';

const AdminDashboardPage = () => {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);

  const loadData = () => {
    api.get('/admin/users').then((res) => setUsers(res.data));
    api.get('/admin/jobs').then((res) => setJobs(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const blockUser = async (id) => {
    await api.patch(`/admin/users/${id}/block`);
    loadData();
  };

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    loadData();
  };

  const deleteJob = async (id) => {
    await api.delete(`/jobs/${id}`);
    loadData();
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>Manage Users</h2>
        {users.map((u) => (
          <div key={u._id} className="row">
            <span>{u.name} ({u.role}) {u.blocked ? '• blocked' : ''}</span>
            <div>
              <button onClick={() => blockUser(u._id)}>Block</button>
              <button onClick={() => deleteUser(u._id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>Manage Jobs</h2>
        {jobs.map((j) => (
          <div key={j._id} className="row">
            <span>{j.title} @ {j.company}</span>
            <button onClick={() => deleteJob(j._id)}>Delete</button>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AdminDashboardPage;
