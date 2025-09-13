// 📄 src/pages/Stories.jsx
import React, { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

const Stories = () => {
  const [stories, setStories] = useState([]);
  const [domain, setDomain] = useState('All');

  useEffect(() => {
    fetch('/data/stories.json')
      .then((res) => res.json())
      .then((data) => setStories(data.stories || []))
      .catch((err) => console.error('Failed to load stories.json', err));
  }, []);

  const domains = ['All', ...new Set(stories.map((s) => s.domain))];

  const filteredStories =
    domain === 'All' ? stories : stories.filter((s) => s.domain === domain);

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/home' }, { label: 'Stories' }]} />
      
      <div className="page-header">
        <h1>Success Stories</h1>
        <p>Read inspiring stories from successful professionals who have achieved their career goals.</p>
      </div>

      {/* Filter */}
      <div className="filter-bar">
        <div className="filter-group">
          <div className="flex items-center gap-6">
            <label className="text-sm font-medium text-gray-700">Filter by Domain:</label>
            <div className="flex gap-6">
              {domains.map((d, idx) => (
                <label key={idx} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="domain"
                    value={d}
                    checked={domain === d}
                    onChange={(e) => setDomain(e.target.value)}
                    className="mr-2 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700">{d}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid-fixed-cards">
        {filteredStories.map((story) => (
          <div key={story.id} className="card story-card">
            <div className="story-image">
              <img
                src={story.photo}
                alt={story.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="story-content text-center">
              <h3 className="card-title">{story.name}</h3>
              <span className="inline-block px-3 py-1 bg-primary text-white text-sm rounded-full mb-3">
                {story.domain}
              </span>
              <p className="card-text">{story.summary}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredStories.length === 0 && (
        <div className="card">
          <div className="card-body text-center">
            <h3>No stories found</h3>
            <p>No success stories available for this domain. Try selecting a different filter.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stories;
