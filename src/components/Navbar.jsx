import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const Navbar = () => {
  const { user } = useUser();
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    if (user.userType) {
      fetch('/data/menus.json')
        .then((res) => res.json())
        .then((data) => {
          if (data[user.userType]) {
            setMenus(data[user.userType]);
          }
        })
        .catch((err) => console.error('Failed to load menus.json', err));
    } else {
      setMenus([
        { label: 'About', path: '/about' },
        { label: 'Contact', path: '/contact' },
      ]);
    }
  }, [user.userType]);

  return (
    <nav>
      <div className="container">
        <Link 
          to={user.userType ? "/home" : "/"} 
          className="logo"
        >
          <img 
            src="/images/logo.png" 
            alt="NextStep Navigator" 
            className="logo-image"
          />
          <span className="logo-text">NextStep Navigator</span>
        </Link>

        {user.userType && <span className="greeting">Welcome, {user.name || 'Guest'}!</span>}
        <ul>
          {menus.map((item, idx) => (
            <li key={idx}>
              <Link to={item.path} className="menu-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
