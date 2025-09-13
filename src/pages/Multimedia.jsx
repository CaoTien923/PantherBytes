import React, { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { useUser } from '../contexts/UserContext';

const Multimedia = () => {
  const { userType } = useUser();
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetch('/data/multimedia.json')
      .then((res) => res.json())
      .then((data) => setResources(data.resources || []))
      .catch((err) => console.error('Failed to load multimedia.json', err));
  }, []);

  const categories = ['All', ...new Set(resources.map((r) => r.category))];

  const filtered = resources.filter((item) => {
    const matchUser =
      !item.userType || item.userType.length === 0 || !userType
        ? true
        : item.userType.includes(userType);
    const matchCategory = category === 'All' || item.category === category;
    return matchUser && matchCategory;
  });

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/home' }, { label: 'Multimedia' }]} />
      
      <div className="page-header">
        <h1>Multimedia Guidance</h1>
        <p>Watch educational videos and multimedia content tailored to your user type and interests.</p>
      </div>

        <div className="filter-bar max-w-fit mx-auto">
        <div className="filter-group">
          <div className="flex items-center flex-nowrap gap-4 px-4 py-2">
            <label className="text-sm font-medium text-gray-700">Choose a topic</label>
            {categories.map((cat, idx) => (
              <label key={idx} className={`flex items-center cursor-pointer ${cat === 'internships' ? 'order-4' : ''}`}>
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={category === cat}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mr-2 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">{cat}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <div className="card-body text-center">
            <h3>No multimedia resources available</h3>
            <p>No multimedia resources available for your selection. Try changing the filter.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1">
          {filtered.map((item) => (
            <div key={item.id} className="card">
              <div className="card-body">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="card-title">{item.title}</h3>
                  <span className="px-3 py-1 bg-secondary text-white text-sm rounded-full">
                    {item.category}
                  </span>
                </div>

                <div className="mb-4">
                  <a 
                    href={item.embedUrl.replace('/embed/', '/watch?v=')} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="relative cursor-pointer max-w-sm mx-auto">
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black bg-opacity-50 rounded-full p-2">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>

                <details className="mt-4">
                  <summary className="cursor-pointer font-semibold text-primary hover:text-primary-700">
                    View Transcript
                  </summary>
                  <div className="mt-2 p-4 bg-light rounded-lg">
                    <p className="text-sm leading-relaxed">{item.transcript}</p>
                  </div>
                </details>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Multimedia;
