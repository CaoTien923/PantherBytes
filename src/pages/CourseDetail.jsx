import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { useFavorites } from '../contexts/FavoritesContext';

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedModule, setExpandedModule] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/courseDetail.json');
        if (!response.ok) {
          throw new Error('Failed to fetch course details');
        }
        const courses = await response.json();
        const foundCourse = courses.find(c => c.id === courseId);

        if (!foundCourse) {
          setError('Course not found');
        } else {
          setCourse(foundCourse);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      fetchCourseDetails();
    }
  }, [courseId]);

  const toggleModule = (moduleIndex) => {
    setExpandedModule(expandedModule === moduleIndex ? null : moduleIndex);
  };

  const handleBookmarkToggle = () => {
    if (course) {
      if (isFavorite(course.id)) {
        removeFromFavorites(course.id);
      } else {
        addToFavorites(course);
      }
    }
  };

  const getFieldColor = (field) => {
    const colors = {
      'Information Technology': 'bg-blue-100 text-blue-800',
      'Business & Management': 'bg-green-100 text-green-800',
      'Healthcare': 'bg-red-100 text-red-800',
      'Engineering': 'bg-purple-100 text-purple-800',
      'Creative Arts': 'bg-orange-100 text-orange-800'
    };
    return colors[field] || 'bg-gray-100 text-gray-800';
  };


  if (loading) {
    return (
      <div className="container">
        <div className="flex justify-center items-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading course details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="text-center py-12">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/home')}
            className="btn btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container">
        <div className="text-center py-12">
          <div className="text-gray-500 text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Course Data</h2>
          <p className="text-gray-600 mb-6">Unable to load course information.</p>
          <button
            onClick={() => navigate('/home')}
            className="btn btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Breadcrumb
        items={[
          { label: 'Home', link: '/home' },
          { label: 'Courses', link: '/home' },
          { label: course.title, link: '#' }
        ]}
      />

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
            <p className="text-lg text-gray-600 mb-6">{course.overview}</p>

            <div className="flex flex-wrap gap-3 mb-6">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getFieldColor(course.field || 'Other')}`}>
                {course.field || 'General'}
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                Duration: {course.duration}
              </span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Learning Objectives</h2>
          <ul className="space-y-3 mb-8">
            {course.objectives?.map((objective, index) => (
              <li key={index} className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700">{objective}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Modules</h2>
          <div className="space-y-4">
            {course.modules?.map((module, index) => (
              <div key={index} className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
                <button
                  onClick={() => toggleModule(index)}
                  className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
                >
                  <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-500 mr-3 whitespace-nowrap">
                      {module.topics?.length || 0} topics
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${expandedModule === index ? 'rotate-180' : ''
                        }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {expandedModule === index && (
                  <div className="px-6 py-4 bg-white">
                    <ul className="space-y-2">
                      {module.topics?.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start">
                          <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>


        {course.resources && course.resources.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Additional Resources</h2>
            <div className="space-y-4">
              {course.resources.map((resource, index) => (
                <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{resource.title}</h3>
                    <p className="text-gray-600">Type: {resource.type}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      View Resource
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn btn-primary btn-lg">
            Start Learning
          </button>
          <button 
            className={`btn btn-lg ${isFavorite(course.id) ? 'btn-success' : 'btn-secondary'}`}
            onClick={handleBookmarkToggle}
          >
            {isFavorite(course.id) ? '✓ Bookmarked' : 'Add to Bookmark'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
