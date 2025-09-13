// 📄 src/pages/Resources.jsx
import React, { useEffect, useState } from "react";
import Breadcrumb from "../components/Breadcrumb";
import { useFavorites } from '../contexts/FavoritesContext';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [filter, setFilter] = useState("all");
  const { addToFavorites, isFavorite } = useFavorites();

  useEffect(() => {
    fetch("/data/resources.json")
      .then((res) => res.json())
      .then((data) => setResources(data.resources || []))
      .catch((err) => console.error("Failed to load resources.json", err));
  }, []);

  const filteredResources =
    filter === "all"
      ? resources
      : resources.filter((item) => item.type === filter);

  return (
    <div className="container">
      <Breadcrumb
        items={[
          { label: "Home", to: "/home" },
          { label: "Resources" }
        ]}
      />

      <div className="page-header">
        <h1>Resource Library</h1>
        <p>Explore curated resources including articles, eBooks, checklists, and webinars to support your career journey.</p>
      </div>

      {/* Filter by Type */}
      <div className="filter-bar">
        <div className="filter-group">
          <div className="flex items-center gap-6">
            <label className="text-sm font-medium text-gray-700">Filter by Type:</label>
            <div className="flex gap-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="resource-type"
                  value="all"
                  checked={filter === "all"}
                  onChange={(e) => setFilter(e.target.value)}
                  className="mr-2 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">All Resources</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="resource-type"
                  value="article"
                  checked={filter === "article"}
                  onChange={(e) => setFilter(e.target.value)}
                  className="mr-2 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">Articles</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="resource-type"
                  value="ebook"
                  checked={filter === "ebook"}
                  onChange={(e) => setFilter(e.target.value)}
                  className="mr-2 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">eBooks</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="resource-type"
                  value="checklist"
                  checked={filter === "checklist"}
                  onChange={(e) => setFilter(e.target.value)}
                  className="mr-2 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">Checklists</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="resource-type"
                  value="webinar"
                  checked={filter === "webinar"}
                  onChange={(e) => setFilter(e.target.value)}
                  className="mr-2 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700">Webinars</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Resource List */}
      <div className="grid-fixed-cards">
        {filteredResources.length === 0 ? (
          <div className="card">
            <div className="card-body text-center">
              <h3>No resources available</h3>
              <p>No resources available for this selection. Try changing the filter.</p>
            </div>
          </div>
        ) : (
          filteredResources.map((res) => (
            <div key={res.id} className="card h-full flex flex-col">
              <div className="card-body flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="card-title flex-1 mr-2">{res.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${
                    res.type === 'article' ? 'bg-blue-100 text-blue-800' :
                    res.type === 'ebook' ? 'bg-green-100 text-green-800' :
                    res.type === 'checklist' ? 'bg-yellow-100 text-yellow-800' :
                    res.type === 'webinar' ? 'bg-purple-100 text-purple-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {res.type.charAt(0).toUpperCase() + res.type.slice(1)}
                  </span>
                </div>
                
                <p className="card-text flex-grow">{res.description}</p>
                
                <div className="mt-auto pt-4">
                  <a
                    href={res.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full mb-3"
                  >
                    {res.type === 'ebook' || res.type === 'checklist' ? 'View PDF' : 'View Resource'}
                  </a>
                  
                  {/* Action buttons - Left and right corners */}
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200 h-10">
                    <button 
                      className={`p-1.5 rounded-full transition-all duration-200 ${
                        isFavorite(res.id) 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      onClick={() => addToFavorites(res)}
                      title={isFavorite(res.id) ? 'Remove from bookmarks' : 'Add to bookmarks'}
                    >
                      <svg 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                        className="bookmark-icon"
                      >
                        <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                      </svg>
                    </button>
                    
                    <button 
                      className="p-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200"
                      onClick={() => {
                        // Share functionality not working as required
                        alert('Share feature coming soon!');
                      }}
                      title="Share this resource"
                    >
                      <svg 
                        width="16" 
                        height="16" 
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
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Resources;
