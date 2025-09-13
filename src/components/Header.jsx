import React from 'react';
import VisitorCounter from './VisitorCounter';
import ClockLocation from './ClockLocation';

const Header = () => {
  const handleDummy = (msg) => {
    alert(`${msg} is not functional in this demo (UI only).`);
  };

  return (
    <header>
      <div className="container">
        {/* Left: Time + Visitors */}
        <div className="left-section">
          <ClockLocation />
          <VisitorCounter />
        </div>

        {/* Right: Auth Links */}
        <div className="right-section">
          <a href="#" onClick={(e) => { e.preventDefault(); handleDummy('Login'); }} className="auth-link">Login</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleDummy('Sign up'); }} className="auth-link">Sign Up</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
