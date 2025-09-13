import React, { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

const Feedback = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  // Overall validation function
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format. Example: user@example.com';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });

    // Validate individual field on blur
    const newErrors = { ...errors };
    
    if (name === 'email' && value.trim()) {
      if (!validateEmail(value)) {
        newErrors.email = 'Invalid email format. Example: user@example.com';
      } else {
        delete newErrors.email;
      }
    }

    if (name === 'name' && value.trim()) {
      if (value.trim().length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      } else {
        delete newErrors.name;
      }
    }

    if (name === 'message' && value.trim()) {
      if (value.trim().length < 10) {
        newErrors.message = 'Message must be at least 10 characters';
      } else {
        delete newErrors.message;
      }
    }

    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form before submission
    const newErrors = validateForm();
    setErrors(newErrors);
    
    // Mark all fields as touched
    setTouched({ name: true, email: true, message: true });
    
    // Only submit if no errors
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
      setTouched({});
    }
  };

  return (
    <div className="container">
      <Breadcrumb items={[
        { label: 'Home', to: '/home' },
        { label: 'Feedback' }
      ]} />
      
      <div className="page-header">
        <h1>Feedback</h1>
        <p>We value your input! Share your thoughts, suggestions, or report any issues to help us improve.</p>
      </div>

      <div className="container-sm">
        <div className="card">
          <div className="card-body">
            {submitted && (
              <div className="p-4 bg-success text-white rounded-lg mb-6 text-center">
                <h3 className="text-lg font-semibold">✅ Thank you for your feedback!</h3>
                <p>We appreciate your input and will review it carefully.</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${touched.name && errors.name ? 'error' : ''}`}
                  placeholder="Your full name"
                  required
                />
                {touched.name && errors.name && (
                  <div className="error-message">
                    {errors.name}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${touched.email && errors.email ? 'error' : ''}`}
                  placeholder="your.email@example.com"
                  required
                />
                {touched.email && errors.email && (
                  <div className="error-message">
                    {errors.email}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message:</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-control ${touched.message && errors.message ? 'error' : ''}`}
                  placeholder="Tell us about your experience, suggestions, or any issues you encountered..."
                  required
                  minLength={10}
                  rows={6}
                ></textarea>
                {touched.message && errors.message ? (
                  <div className="error-message">
                    {errors.message}
                  </div>
                ) : (
                  <small className="text-muted">Minimum 10 characters required</small>
                )}
              </div>

              <div className="text-center">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={Object.keys(errors).length > 0}
                >
                  Submit Feedback
                </button>
                {Object.keys(errors).length > 0 && (
                  <div className="mt-3 text-center">
                    <small className="text-error">
                      ⚠️ Please fix the errors above before submitting
                    </small>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
