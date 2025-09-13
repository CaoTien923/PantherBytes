import React from 'react';
import { Link } from 'react-router-dom';

const CourseTest = () => {
  const testCourses = [
    { id: 'it6', title: 'Cybersecurity Fundamentals', description: 'Basics of protecting systems from phishing and cyber threats.' },
    { id: 'it1', title: 'HTML5 Fundamentals', description: 'Learn the basics of HTML5 for building web pages.' },
    { id: 'bus1', title: 'Introduction to KPIs', description: 'Learn how to define and track Key Performance Indicators.' },
    { id: 'health1', title: 'Nutrition and Vitamins', description: 'Study the role of vitamins in maintaining strong bones.' }
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>Course Navigation Test</h1>
        <p>Click on any course to test navigation to course details page.</p>
      </div>

      <div className="grid grid-auto-fit">
        {testCourses.map((course) => (
          <div key={course.id} className="card">
            <div className="card-body text-center">
              <h3 className="card-title">{course.title}</h3>
              <p className="card-text">{course.description}</p>
              <Link 
                to={`/course/${course.id}`} 
                className="btn btn-primary"
              >
                View Course Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link to="/home" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default CourseTest;
