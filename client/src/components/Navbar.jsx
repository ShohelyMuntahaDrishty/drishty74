import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      <h1>AlumNet</h1>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Job Board</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && <Link to="/profile">Profile</Link>}
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        {!user ? <Link to="/login">Login</Link> : <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
};

export default Navbar;
