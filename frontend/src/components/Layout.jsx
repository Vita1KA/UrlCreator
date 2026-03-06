import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Layout = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            🔗 URL Shortener
          </Link>
          
          <ul className="navbar-nav">
            <li>
              <Link to="/" className={isActive('/')}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={isActive('/about')}>
                About
              </Link>
            </li>
            
            {isAuthenticated() ? (
              <>
                <li style={{ color: '#6b7280', paddingLeft: '10px' }}>
                  {user?.email} {user?.role === 'Admin' && '(Admin)'}
                </li>
                <li>
                  <button
                    onClick={logout}
                    className="btn btn-secondary"
                    style={{ padding: '6px 16px', fontSize: '14px' }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login" className={isActive('/login')}>
                  <button className="btn btn-primary" style={{ padding: '6px 16px', fontSize: '14px' }}>
                    Login
                  </button>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </nav>
      
      <main>{children}</main>
      
      <footer style={{ 
        textAlign: 'center', 
        padding: '20px', 
        marginTop: '50px',
        borderTop: '1px solid #e5e7eb',
        color: '#6b7280'
      }}>
        <p>© 2026 URL Shortener - INFORCE .NET Task</p>
      </footer>
    </>
  );
};

export default Layout;
