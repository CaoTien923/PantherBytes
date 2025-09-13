import React, { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { useFavorites } from '../contexts/FavoritesContext';
import { useUser } from '../contexts/UserContext';

const CareerBank = () => {
  const [careers, setCareers] = useState([]);
  const [industryFilter, setIndustryFilter] = useState('');
  const [sortOption, setSortOption] = useState('');
  const { addToFavorites, isFavorite } = useFavorites();
  const { user } = useUser();

  useEffect(() => {
    fetch('/data/careers.json')
      .then((res) => res.json())
      .then(setCareers)
      .catch((err) => console.error('Failed to load careers.json', err));
  }, []);

  const filteredCareers = careers
    .filter((career) => {
      const userTypeMatch = !user.userType || 
        career.userType?.includes(user.userType);
      
      const industryMatch = industryFilter ? career.category === industryFilter : true;
      
      return userTypeMatch && industryMatch;
    })
    .sort((a, b) => {
      if (sortOption === 'alphabetical') return a.title.localeCompare(b.title);
      if (sortOption === 'salary') {
        const getMaxSalary = (salaryStr) => {
          const match = salaryStr.match(/\$([0-9,]+)/g);
          if (match && match.length >= 2) {
            return parseInt(match[1].replace(/,/g, ''));
          }
          return 0;
        };
        return getMaxSalary(b.salaryRange) - getMaxSalary(a.salaryRange);
      }
      return 0;
    });

  return (
    <div className="container">
      <Breadcrumb items={[
        { label: 'Home', to: '/home' },
        { label: 'Career Bank' }
      ]} />
      
      <div className="page-header">
        <h1>Career Bank</h1>
        <p>Explore diverse career opportunities and find your perfect match</p>
        {user.userType && (
          <p className="text-sm text-blue-200 mt-2">
            Careers that match your profile:<strong>{user.userType}</strong>
          </p>
        )}
      </div>

      <div className="filter-bar-container">
        <div className="filter-bar">
          <div className="filter-group grid grid-cols-2 gap-6">
            <div className="filter-column flex items-center gap-3">
              <label htmlFor="industry-filter" className="whitespace-nowrap">Choose an Industry: </label>
              <select 
                id="industry-filter"
                value={industryFilter} 
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="form-control flex-1"
              >
                <option value="">All Industries</option>
                <option value="Hospitality">Hospitality</option>
                <option value="Retail">Retail</option>
                <option value="Education">Education</option>
                <option value="Sales">Sales</option>
                <option value="Customer Service">Customer Service</option>
                <option value="Administration">Administration</option>
                <option value="Technology">Technology</option>
                <option value="Logistics">Logistics</option>
              </select>
            </div>

            <div className="filter-column flex items-center gap-3">
              <label htmlFor="sort-filter" className="whitespace-nowrap">Sort by:</label>
              <select 
                id="sort-filter"
                value={sortOption} 
                onChange={(e) => setSortOption(e.target.value)}
                className="form-control flex-1"
              >
                <option value="">Default</option>
                <option value="alphabetical">Alphabetical</option>
                <option value="salary">Salary</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-fixed-cards">
        {filteredCareers.map((career) => (
          <div key={career.id} className="card career-card">
            <div className="card-body flex flex-col h-full">
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={career.image} 
                  alt={career.title} 
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="card-title text-lg font-bold mb-2">{career.title}</h3>
                  <span className="inline-block px-3 py-1 bg-primary text-white text-sm rounded-full">
                    {career.category}
                  </span>
                </div>
              </div>
              
              <div className="mb-4 flex-grow">
                <p className="card-text text-sm text-gray-600 leading-relaxed">{career.description}</p>
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Required Skills:</h4>
                <div className="flex flex-wrap gap-1">
                  {career.skills.map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mb-4">
                <h4 className="font-semibold text-sm text-gray-700 mb-1">Education:</h4>
                <p className="text-sm text-gray-600">{career.education}</p>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-semibold text-sm text-gray-700 mb-1">Salary Range:</h4>
                  <p className="text-lg font-bold text-primary">
                    {career.salaryRange}
                  </p>
                </div>
                <button className="btn btn-primary btn-sm">
                  Apply Now
                </button>
              </div>
              
              <div className="flex justify-between items-center pt-3 border-t border-gray-200 h-12 mt-auto">
                <button 
                  className={`p-2 rounded-full transition-all duration-200 ${
                    isFavorite(career.id) 
                      ? 'bg-primary text-white shadow-md' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  onClick={() => addToFavorites(career)}
                  title={isFavorite(career.id) ? 'Remove from bookmarks' : 'Add to bookmarks'}
                >
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    className="bookmark-icon"
                  >
                    <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                  </svg>
                </button>
                
                <button 
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200"
                  onClick={() => {    
                    alert('Share feature coming soon!');
                  }}
                  title="Share this career"
                >
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    className="share-icon"
                  >
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCareers.length === 0 && (
        <div className="card">
          <div className="card-body text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3>No careers found</h3>
            <p>No career opportunities match your current user type and filters.</p>
            {user.userType && (
              <p className="text-sm text-gray-500 mt-2">
                Current user type: <strong>{user.userType}</strong>
              </p>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Try adjusting your filters or update your user type in settings.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerBank;
