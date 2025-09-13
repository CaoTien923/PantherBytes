import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import { useUser } from "../contexts/UserContext";
import { useFavorites } from '../contexts/FavoritesContext';

const Admission = () => {
  const { section } = useParams(); // get slug from URL
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fieldFilter, setFieldFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const { user } = useUser();
  const { addToFavorites, isFavorite } = useFavorites();

  const getFilteredCourses = () => {
    return courses.filter(course => {
      const userTypeMatch = !user.userType || course.userType?.includes(user.userType);

      const fieldMatch = fieldFilter === "all" || course.field === fieldFilter;

      const levelMatch = levelFilter === "all" || course.tags.includes(levelFilter);

      return userTypeMatch && fieldMatch && levelMatch;
    });
  };

  const getUniqueFields = () => {
    const fields = [...new Set(courses.map(course => course.field))];
    return fields.sort();
  };

  useEffect(() => {
    fetch("/data/course.json")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => console.error("Failed to load course.json", err));
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading courses...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Breadcrumb
        items={[
          { label: "Home", to: "/home" },
          { label: "Admission & Coaching" }
        ]}
      />

      <div className="page-header">
        <h1>Admission & Coaching Section</h1>
        <p>Explore our comprehensive course offerings across different career fields to help you succeed in your academic and career journey.</p>
        {user.userType && (
          <p className="text-sm text-blue-200 mt-2">
            📋 Showing courses suitable for: <strong>{user.userType}</strong>
          </p>
        )}
      </div>

      <div className="filter-bar-container">
        <div className="filter-bar">
          <div className="filter-group grid grid-cols-2 gap-6">
            <div className="filter-column flex items-center gap-3">
              <label htmlFor="field-filter" className="whitespace-nowrap">Choose a Field:</label>
              <select
                id="field-filter"
                value={fieldFilter}
                onChange={(e) => setFieldFilter(e.target.value)}
                className="form-control flex-1"
              >
                <option value="all">All</option>
                {getUniqueFields().map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-column flex items-center gap-3">
              <label htmlFor="level-filter" className="whitespace-nowrap">Sort by:</label>
              <select
                id="level-filter"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="form-control flex-1"
              >
                <option value="all">All</option>
                <option value="basic">Basic</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-fixed-cards">
        {getFilteredCourses().length === 0 ? (
          <div className="card">
            <div className="card-body text-center">
              <div className="text-6xl mb-4">📚</div>
              <h3>No courses available</h3>
              <p>No courses match your current filters and preferences.</p>
              {user.userType && (
                <p className="text-sm text-gray-500 mt-2">
                  Current user type: <strong>{user.userType}</strong>
                </p>
              )}
              {(fieldFilter !== "all" || levelFilter !== "all") && (
                <div className="text-sm text-gray-500 mt-1">
                  {fieldFilter !== "all" && (
                    <p>Current field filter: <strong>{fieldFilter}</strong></p>
                  )}
                  {levelFilter !== "all" && (
                    <p>Current level filter: <strong>{levelFilter}</strong></p>
                  )}
                </div>
              )}
              <p className="text-sm text-gray-500 mt-1">
                Try adjusting your filters or updating your user type in settings.
              </p>
            </div>
          </div>
        ) : (
          getFilteredCourses().map((course) => (
            <div key={course.id} className="card h-full flex flex-col">
              <div className="card-body flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="card-title flex-1 mr-2">{course.title}</h3>
                </div>

                <p className="text-sm text-gray-500 mb-2">{course.field}</p>
                <p className="card-text flex-grow">{course.description}</p>

                <div className="mt-auto pt-4">
                  <button
                    className="btn btn-primary w-full mb-3"
                    onClick={() => navigate(`/course/${course.id}`)}
                  >
                    View Course Details
                  </button>

                  <div className="flex justify-between items-center pt-2 border-t border-gray-200 h-10">
                    <button
                      className={`p-1.5 rounded-full transition-all duration-200 ${isFavorite(course.id)
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      onClick={() => addToFavorites(course)}
                      title={isFavorite(course.id) ? 'Remove from bookmarks' : 'Add to bookmarks'}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="bookmark-icon"
                      >
                        <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
                      </svg>
                    </button>

                    <button
                      className="p-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                      onClick={() => {
                        alert('Share feature coming soon!');
                      }}
                      title="Share this course"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="share-icon"
                      >
                        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Admission;
