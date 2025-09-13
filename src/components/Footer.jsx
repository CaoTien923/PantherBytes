import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const Footer = () => {
  const { user, setUser } = useUser();

  const handleChangeUserType = () => {
    setUser({
      name: '',
      email: '',
      contact: '',
      userType: '',
    });
  };

  return (
    <>
      {user.userType && (
        <div className="change-user-type-section">
          <div className="container">
            <div className="text-center">
              <Link 
                to="/" 
                className="btn btn-outline"
                onClick={handleChangeUserType}
                style={{ 
                  background: 'rgba(59, 130, 246, 0.1)', 
                  color: 'var(--primary-600)', 
                  borderColor: 'var(--primary-600)',
                  marginBottom: '0'
                }}
              >
                🔄 Change User Type
              </Link>
            </div>
          </div>
        </div>
      )}
      
      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} NextStep Navigator. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
