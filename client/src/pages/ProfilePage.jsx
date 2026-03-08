import { useEffect, useState } from 'react';
import { api } from '../api/api';

const ProfilePage = () => {
  const [profile, setProfile] = useState({
    profilePhoto: '',
    name: '',
    university: '',
    department: '',
    graduationYear: '',
    currentJob: '',
    company: '',
    skills: '',
    bio: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/profile/me').then((res) => {
      const data = res.data;
      setProfile({
        ...data,
        skills: (data.skills || []).join(', ')
      });
    });
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    const payload = {
      ...profile,
      skills: profile.skills.split(',').map((s) => s.trim()).filter(Boolean)
    };
    await api.put('/profile/me', payload);
    setMessage('Profile updated successfully.');
  };

  return (
    <form className="card form" onSubmit={saveProfile}>
      <h2>My Profile</h2>
      {message && <p>{message}</p>}
      <input placeholder="Profile photo URL" value={profile.profilePhoto || ''} onChange={(e) => setProfile({ ...profile, profilePhoto: e.target.value })} />
      <input placeholder="Full name" value={profile.name || ''} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
      <input placeholder="University" value={profile.university || ''} onChange={(e) => setProfile({ ...profile, university: e.target.value })} />
      <input placeholder="Department" value={profile.department || ''} onChange={(e) => setProfile({ ...profile, department: e.target.value })} />
      <input placeholder="Graduation year" value={profile.graduationYear || ''} onChange={(e) => setProfile({ ...profile, graduationYear: e.target.value })} />
      <input placeholder="Current job" value={profile.currentJob || ''} onChange={(e) => setProfile({ ...profile, currentJob: e.target.value })} />
      <input placeholder="Company" value={profile.company || ''} onChange={(e) => setProfile({ ...profile, company: e.target.value })} />
      <input placeholder="Skills (comma separated)" value={profile.skills || ''} onChange={(e) => setProfile({ ...profile, skills: e.target.value })} />
      <textarea placeholder="Bio" value={profile.bio || ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
      <button type="submit">Save Profile</button>
    </form>
  );
};

export default ProfilePage;
