import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h2>Welcome, {user?.name}</h2>
        <p>Email: {user?.email}</p>
        <p>Role: {user?.role}</p>
        <p className="protected-msg">
          🔒 This page is only visible after successful authentication.
        </p>
        <button onClick={handleLogout}>Log out</button>
      </div>
    </div>
  );
};

export default Dashboard;
