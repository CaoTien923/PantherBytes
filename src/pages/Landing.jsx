import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

const Landing = () => {
  const navigate = useNavigate();
  const { setUser, user } = useUser();

  const [form, setForm] = useState({
    name: '',
    email: '',
    contact: '',
    userType: ''
  });

  const [errors, setErrors] = useState({});

    const validateName = (name) => {
    const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
    return nameRegex.test(name.trim());
  };

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  };

  const validatePhone = (phone) => {  
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const phoneRegex = /^(\+\d{1,3})?\d{7,15}$/;
    return phoneRegex.test(cleanPhone) && cleanPhone.length >= 7 && cleanPhone.length <= 16;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    let newErrors = { ...errors };
    
    if (name === 'name') {
      if (value && !validateName(value)) {
        newErrors.name = 'Name can only contain letters and spaces';
      } else {
        delete newErrors.name;
      }
    }
    
    if (name === 'email') {
      if (value && !validateEmail(value)) {
        newErrors.email = 'Please enter a valid email address';
      } else {
        delete newErrors.email;
      }
    }
    
    if (name === 'contact') {
      if (value && !validatePhone(value)) {
        newErrors.contact = 'Please enter a valid phone number (7-16 digits, international format supported)';
      } else {
        delete newErrors.contact;
      }
    }
    
    setErrors(newErrors);
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    
    if (!form.name.trim()) {
      newErrors.name = 'Please enter your name';
    } else if (!validateName(form.name)) {
      newErrors.name = 'Name can only contain letters and spaces';
    }
    
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!validateEmail(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!form.contact.trim()) {
      newErrors.contact = 'Please enter your phone number';
    } else if (!validatePhone(form.contact)) {
      newErrors.contact = 'Please enter a valid phone number (7-16 digits, international format supported)';
    }
    
    if (!form.userType) {
      newErrors.userType = 'Please select your user type';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      setUser(form);
      navigate('/home', { replace: true });
    }
  };

  const scrollToForm = () => {
    const formSection = document.querySelector('.form-section');
    if (formSection) {
      formSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="landing-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to NextStep Navigator</h1>
          <h2 className="hero-subtitle">Your Guide to the Future</h2>
          <p className="hero-description">
            Discover your career path, prepare for admissions, and grow professionally with our comprehensive guidance platform.
          </p>
          
          <div className="scroll-indicator">
            <div className="scroll-arrow" onClick={scrollToForm}>
              <div className="arrow-icon">↓</div>
              <div className="arrow-text">Please filling out this form helps us give you the best support</div>
            </div>
          </div>
          
          {user.userType && user.name && (
            <div className="welcome-back-card">
              <div className="welcome-icon">👋</div>
              <div className="welcome-content">
                <p className="welcome-text">Welcome back, <strong>{user.name}</strong>!</p>
                <p className="welcome-subtext">You can update your information below or change your user type.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="form-section">
        <div className="form-card">
          
          <form onSubmit={handleSubmit} className="landing-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                <span className="label-icon"></span>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`form-control ${errors.name ? 'error' : ''}`}
                placeholder="Enter your full name (letters only)"
                required
                onKeyPress={(e) => {
                  if (!/^[a-zA-ZÀ-ỹ\s]$/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete') {
                    e.preventDefault();
                  }
                }}
              />
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <span className="label-icon"></span>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`form-control ${errors.email ? 'error' : ''}`}
                placeholder="your.email@example.com"
                required
              />
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="contact" className="form-label">
                <span className="label-icon"></span>
                Phone Number
              </label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                className={`form-control ${errors.contact ? 'error' : ''}`}
                placeholder="+1 (555) 123-4567 or 5551234567"
                required
                onKeyPress={(e) => {
                  if (!/^[0-9+\-\s().]$/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete') {
                    e.preventDefault();
                  }
                }}
              />
              {errors.contact && <div className="error-message">{errors.contact}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">
                <span className="label-icon"></span>
                Select Your Category
              </label>
              {errors.userType && <div className="error-message">{errors.userType}</div>}
              <div className="user-type-grid">
                <label className={`user-type-card ${form.userType === 'student' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="student"
                    checked={form.userType === 'student'}
                    onChange={handleChange}
                    className="user-type-input"
                  />
                  <div className="user-type-content">
                      <div className="user-type-text">
                      <span className="user-type-title">Student</span>
                      <span className="user-type-desc">Grade 8-12</span>
                    </div>
                  </div>
                </label>

                <label className={`user-type-card ${form.userType === 'graduate' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="graduate"
                    checked={form.userType === 'graduate'}
                    onChange={handleChange}
                    className="user-type-input"
                  />
                  <div className="user-type-content">
                    <div className="user-type-text">
                      <span className="user-type-title">Graduate</span>
                      <span className="user-type-desc">UG / PG</span>
                    </div>
                  </div>
                </label>

                <label className={`user-type-card ${form.userType === 'professional' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="professional"
                    checked={form.userType === 'professional'}
                    onChange={handleChange}
                    className="user-type-input"
                  />
                  <div className="user-type-content">
                    <div className="user-type-text">
                      <span className="user-type-title">Professional</span>
                      <span className="user-type-desc">Working Professional</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-submit">
              <button type="submit" className="submit-btn">
                <div className="arrow-icon-container">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 12L16 12M16 12L13 9M16 12L13 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Landing;
