import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="container">
      <div className="page-header">
        <h1>Welcome to NextStep Navigator</h1>
        <p>Your comprehensive guide to explore career paths, prepare for admissions, and grow professionally.</p>
      </div>

      <div className="grid grid-auto-fit">
        <div className="card">
          <div className="card-body text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-blue-600">
                  <path d="M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V8A2,2 0 0,1 4,6H8V4A2,2 0 0,1 10,2M14,6V4H10V6H14Z" />
                </svg>
              </div>
            </div>
            <h3 className="card-title">Career Bank</h3>
            <p className="card-text">Explore diverse career opportunities and find your perfect match.</p>
            <Link to="/career-bank" className="btn btn-primary">Explore Careers</Link>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-green-600">
                  <path d="M5,13.18V17H7V13.18L9,15.18L10.41,13.77L6.5,9.86L2.59,13.77L4,15.18L5,13.18M12,3A1,1 0 0,1 13,4V11.26L16.71,14.97L18.12,13.56L14.41,9.85L10.71,13.56L12.12,14.97L13,14.09V4A1,1 0 0,1 12,3M21,18H19V20H21V18M19,16H17V18H19V16M15,18H13V20H15V18M11,18H9V20H11V18M7,18H5V20H7V18Z" />
                </svg>
              </div>
            </div>
            <h3 className="card-title">Admission Guidance</h3>
            <p className="card-text">Get expert guidance for college and university admissions.</p>
            <Link to="/admission" className="btn btn-primary">Get Guidance</Link>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-purple-600">
                  <path d="M9,2V8H7V2H9M13,2V8H11V2H13M17,2V8H15V2H17M19,10A2,2 0 0,0 17,12H15V14H13V12H11V14H9V12H7A2,2 0 0,0 5,14V16A2,2 0 0,0 7,18H9V20H11V18H13V20H15V18H17A2,2 0 0,0 19,16V14A2,2 0 0,0 17,12M7,14H17V16H7V14Z" />
                </svg>
              </div>
            </div>
            <h3 className="card-title">Interest-Based Quiz</h3>
            <p className="card-text">Discover your interests and get personalized recommendations.</p>
            <Link to="/quiz" className="btn btn-primary">Take Quiz</Link>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-orange-600">
                  <path d="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,19H5V5H19V19M17,12H12V17H10V12H5V10H10V5H12V10H17V12Z" />
                </svg>
              </div>
            </div>
            <h3 className="card-title">Resource Library</h3>
            <p className="card-text">Access articles, eBooks, checklists, and webinars.</p>
            <Link to="/resources" className="btn btn-primary">Browse Resources</Link>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-600">
                  <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" />
                </svg>
              </div>
            </div>
            <h3 className="card-title">Success Stories</h3>
            <p className="card-text">Read inspiring stories from successful professionals.</p>
            <Link to="/stories" className="btn btn-primary">Read Stories</Link>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-red-600">
                  <path d="M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z" />
                </svg>
              </div>
            </div>
            <h3 className="card-title">Multimedia</h3>
            <p className="card-text">Watch videos and multimedia content for learning.</p>
            <Link to="/multimedia" className="btn btn-primary">Watch Videos</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
