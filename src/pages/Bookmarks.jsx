
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { useFavorites } from '../contexts/FavoritesContext';

const Bookmarks = () => {
  const { favorites, removeFromFavorites } = useFavorites();
  const [hoveredItems, setHoveredItems] = React.useState(new Set());
  const [notes, setNotes] = React.useState({});
  const [editingNote, setEditingNote] = React.useState(null);
  const navigate = useNavigate();
  
  // Categorize favorites into careers, resources, and courses
  const careerFavorites = favorites?.filter(item => item.salaryRange) || [];
  const resourceFavorites = favorites?.filter(item => !item.salaryRange && !item.field) || [];
  const courseFavorites = favorites?.filter(item => item.field) || [];

  // Function to handle hover effects
  const handleMouseEnter = (itemId) => {
    setHoveredItems(prev => new Set(prev).add(itemId));
  };

  const handleMouseLeave = (itemId) => {
    setHoveredItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(itemId);
      return newSet;
    });
  };

  // Function to handle notes
  const handleNoteChange = (itemId, note) => {
    setNotes(prev => ({
      ...prev,
      [itemId]: note
    }));
  };

  const startEditingNote = (itemId) => {
    setEditingNote(itemId);
  };

  const stopEditingNote = () => {
    setEditingNote(null);
  };


  // Function to export all bookmarks to PDF file
  const exportAllToPdf = () => {
    if (!favorites || favorites.length === 0) {
      alert('No bookmarks to export!');
      return;
    }

    // Import jsPDF dynamically
    import('jspdf').then(({ default: jsPDF }) => {
      const doc = new jsPDF();
      let yPosition = 20;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 20;
      const maxWidth = doc.internal.pageSize.width - (margin * 2);

      // Helper function to add text with word wrap
      const addText = (text, x, y, options = {}) => {
        const { fontSize = 10, isBold = false, color = '#000000' } = options;
        
        // Clean text to avoid encoding issues
        const cleanText = text ? text.toString().replace(/[^\x00-\x7F]/g, '') : '';
        
        doc.setFontSize(fontSize);
        doc.setTextColor(color);
        if (isBold) {
          doc.setFont('helvetica', 'bold');
        } else {
          doc.setFont('helvetica', 'normal');
        }
        
        const lines = doc.splitTextToSize(cleanText, maxWidth - x);
        doc.text(lines, x, y);
        return y + (lines.length * fontSize * 0.4);
      };

      // Helper function to check if new page is needed
      const checkNewPage = (requiredSpace) => {
        if (yPosition + requiredSpace > pageHeight - margin) {
          doc.addPage();
          yPosition = 20;
        }
      };

      // Header
      yPosition = addText('PANTHERBYTES NAVIGATOR - ALL BOOKMARKS', margin, yPosition, { fontSize: 16, isBold: true, color: '#3B82F6' });
      yPosition += 5;
      yPosition = addText('='.repeat(50), margin, yPosition);
      yPosition += 10;
      yPosition = addText(`Export Date: ${new Date().toLocaleString()}`, margin, yPosition);
      yPosition = addText(`Total Items: ${favorites.length}`, margin, yPosition + 5);
      yPosition += 15;

      // Career Opportunities Section
      if (careerFavorites.length > 0) {
        checkNewPage(20);
        yPosition = addText('💼 CAREER OPPORTUNITIES', margin, yPosition, { fontSize: 14, isBold: true });
        yPosition = addText('-'.repeat(30), margin, yPosition + 5);
        yPosition += 10;

        careerFavorites.forEach((career, index) => {
          checkNewPage(30);
          yPosition = addText(`${index + 1}. ${career.title}`, margin, yPosition, { fontSize: 12, isBold: true });
          yPosition = addText(`Category: ${career.category}`, margin + 10, yPosition + 5);
          yPosition = addText(`Description: ${career.description}`, margin + 10, yPosition + 5);
          yPosition = addText(`Education: ${career.education}`, margin + 10, yPosition + 5);
          yPosition = addText(`Salary Range: ${career.salaryRange || 'Not specified'}`, margin + 10, yPosition + 5);
          yPosition = addText(`Required Skills: ${career.skills?.join(', ') || 'N/A'}`, margin + 10, yPosition + 5);
          if (notes[career.id]) {
            yPosition = addText(`My Note: ${notes[career.id]}`, margin + 10, yPosition + 5, { color: '#059669' });
          }
          yPosition += 10;
        });
      }

      // Resources Section
      if (resourceFavorites.length > 0) {
        checkNewPage(20);
        yPosition = addText('📚 RESOURCES', margin, yPosition, { fontSize: 14, isBold: true });
        yPosition = addText('-'.repeat(30), margin, yPosition + 5);
        yPosition += 10;

        resourceFavorites.forEach((resource, index) => {
          checkNewPage(25);
          yPosition = addText(`${index + 1}. ${resource.title}`, margin, yPosition, { fontSize: 12, isBold: true });
          yPosition = addText(`Type: ${resource.type?.charAt(0)?.toUpperCase() + resource.type?.slice(1)}`, margin + 10, yPosition + 5);
          yPosition = addText(`Description: ${resource.description}`, margin + 10, yPosition + 5);
          yPosition = addText(`Link: ${resource.link}`, margin + 10, yPosition + 5, { color: '#3B82F6' });
          if (notes[resource.id]) {
            yPosition = addText(`My Note: ${notes[resource.id]}`, margin + 10, yPosition + 5, { color: '#059669' });
          }
          yPosition += 10;
        });
      }

      // Courses Section
      if (courseFavorites.length > 0) {
        checkNewPage(20);
        yPosition = addText('🎓 COURSES', margin, yPosition, { fontSize: 14, isBold: true });
        yPosition = addText('-'.repeat(30), margin, yPosition + 5);
        yPosition += 10;

        courseFavorites.forEach((course, index) => {
          checkNewPage(25);
          yPosition = addText(`${index + 1}. ${course.title}`, margin, yPosition, { fontSize: 12, isBold: true });
          yPosition = addText(`Field: ${course.field}`, margin + 10, yPosition + 5);
          yPosition = addText(`Description: ${course.description}`, margin + 10, yPosition + 5);
          yPosition = addText(`Tags: ${course.tags?.join(', ') || 'N/A'}`, margin + 10, yPosition + 5);
          yPosition = addText(`User Type: ${course.userType?.join(', ') || 'N/A'}`, margin + 10, yPosition + 5);
          if (notes[course.id]) {
            yPosition = addText(`My Note: ${notes[course.id]}`, margin + 10, yPosition + 5, { color: '#059669' });
          }
          yPosition += 10;
        });
      }

      // Footer
      checkNewPage(20);
      yPosition = addText('='.repeat(50), margin, yPosition);
      yPosition = addText('Generated by NextStep Navigator', margin, yPosition + 10);
      yPosition = addText('https://pantherbytes-navigator.com', margin, yPosition + 5, { color: '#3B82F6' });

      // Save the PDF
      doc.save(`pantherbytes-all-bookmarks-${new Date().toISOString().split('T')[0]}.pdf`);
    }).catch(error => {
      console.error('Error loading jsPDF:', error);
      alert('Error loading PDF library. Please try again.');
    });
  };

  // Function to export single bookmark to PDF file
  const exportToPdf = (itemId) => {

    // Import jsPDF dynamically
    import('jspdf').then(({ default: jsPDF }) => {
      const doc = new jsPDF();
      let yPosition = 20;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 20;
      const maxWidth = doc.internal.pageSize.width - (margin * 2);

      // Helper function to add text with word wrap
      const addText = (text, x, y, options = {}) => {
        const { fontSize = 10, isBold = false, color = '#000000' } = options;
        
        // Clean text to avoid encoding issues
        const cleanText = text ? text.toString().replace(/[^\x00-\x7F]/g, '') : '';
        
        doc.setFontSize(fontSize);
        doc.setTextColor(color);
        if (isBold) {
          doc.setFont('helvetica', 'bold');
        } else {
          doc.setFont('helvetica', 'normal');
        }
        
        const lines = doc.splitTextToSize(cleanText, maxWidth - x);
        doc.text(lines, x, y);
        return y + (lines.length * fontSize * 0.4);
      };

      // Helper function to add new page if needed
      const checkNewPage = (requiredSpace) => {
        if (yPosition + requiredSpace > pageHeight - margin) {
          doc.addPage();
          yPosition = 20;
        }
      };

      // Find the item to export
      const careerItem = careerFavorites.find(career => career.id === itemId);
      const resourceItem = resourceFavorites.find(resource => resource.id === itemId);
      const courseItem = courseFavorites.find(course => course.id === itemId);
      
      if (!careerItem && !resourceItem && !courseItem) {
        alert('Item not found!');
      return;
    }

      // Header
      yPosition = addText('PANTHERBYTES NAVIGATOR - BOOKMARK EXPORT', margin, yPosition, { fontSize: 16, isBold: true, color: '#3B82F6' });
      yPosition += 5;
      yPosition = addText('='.repeat(50), margin, yPosition);
      yPosition += 10;
      yPosition = addText(`Export Date: ${new Date().toLocaleString()}`, margin, yPosition);
      yPosition += 15;

      // Export single item
      if (careerItem) {
        checkNewPage(20);
        yPosition = addText('💼 CAREER OPPORTUNITY', margin, yPosition, { fontSize: 14, isBold: true });
        yPosition = addText('-'.repeat(30), margin, yPosition + 5);
        yPosition += 10;

        checkNewPage(30);
        yPosition = addText(careerItem.title, margin, yPosition, { fontSize: 12, isBold: true });
        yPosition = addText(`Category: ${careerItem.category}`, margin + 10, yPosition + 5);
        yPosition = addText(`Description: ${careerItem.description}`, margin + 10, yPosition + 5);
        yPosition = addText(`Education: ${careerItem.education}`, margin + 10, yPosition + 5);
        yPosition = addText(`Salary Range: ${careerItem.salaryRange || 'Not specified'}`, margin + 10, yPosition + 5);
        yPosition = addText(`Required Skills: ${careerItem.skills?.join(', ') || 'N/A'}`, margin + 10, yPosition + 5);
        if (notes[careerItem.id]) {
          yPosition = addText(`My Note: ${notes[careerItem.id]}`, margin + 10, yPosition + 5, { color: '#059669' });
        }
      }

      if (resourceItem) {
        checkNewPage(20);
        yPosition = addText('📚 RESOURCE', margin, yPosition, { fontSize: 14, isBold: true });
        yPosition = addText('-'.repeat(30), margin, yPosition + 5);
        yPosition += 10;

        checkNewPage(25);
        yPosition = addText(resourceItem.title, margin, yPosition, { fontSize: 12, isBold: true });
        yPosition = addText(`Type: ${resourceItem.type?.charAt(0)?.toUpperCase() + resourceItem.type?.slice(1)}`, margin + 10, yPosition + 5);
        yPosition = addText(`Description: ${resourceItem.description}`, margin + 10, yPosition + 5);
        yPosition = addText(`Link: ${resourceItem.link}`, margin + 10, yPosition + 5, { color: '#3B82F6' });
        if (notes[resourceItem.id]) {
          yPosition = addText(`My Note: ${notes[resourceItem.id]}`, margin + 10, yPosition + 5, { color: '#059669' });
        }
      }

      if (courseItem) {
        checkNewPage(20);
        yPosition = addText('🎓 COURSE', margin, yPosition, { fontSize: 14, isBold: true });
        yPosition = addText('-'.repeat(30), margin, yPosition + 5);
        yPosition += 10;

        checkNewPage(25);
        yPosition = addText(courseItem.title, margin, yPosition, { fontSize: 12, isBold: true });
        yPosition = addText(`Field: ${courseItem.field}`, margin + 10, yPosition + 5);
        yPosition = addText(`Description: ${courseItem.description}`, margin + 10, yPosition + 5);
        yPosition = addText(`Tags: ${courseItem.tags?.join(', ') || 'N/A'}`, margin + 10, yPosition + 5);
        yPosition = addText(`User Type: ${courseItem.userType?.join(', ') || 'N/A'}`, margin + 10, yPosition + 5);
        if (notes[courseItem.id]) {
          yPosition = addText(`My Note: ${notes[courseItem.id]}`, margin + 10, yPosition + 5, { color: '#059669' });
        }
      }

      // Footer
      checkNewPage(20);
      yPosition = addText('='.repeat(50), margin, yPosition);
      yPosition = addText('Generated by NextStep Navigator', margin, yPosition + 10);
      yPosition = addText('https://pantherbytes-navigator.com', margin, yPosition + 5, { color: '#3B82F6' });

      // Save the PDF
      doc.save(`pantherbytes-bookmarks-${new Date().toISOString().split('T')[0]}.pdf`);
    }).catch(error => {
      console.error('Error loading jsPDF:', error);
      alert('Error loading PDF library. Please try again.');
    });
  };


  return (
    <div className="container">
      <Breadcrumb items={[
        { label: 'Home', to: '/home' },
        { label: 'Bookmarks' }
      ]} />
      
      <div className="page-header">
        <h1>My Bookmarks</h1>
        <p>Your saved career opportunities and resources. <strong>Note:</strong> Bookmarks will be cleared when you refresh the page.</p>
      </div>

      {!favorites || favorites.length === 0 ? (
        <div className="card">
          <div className="card-body text-center">
            <div className="text-6xl mb-4">📚</div>
            <h3>No bookmarks yet</h3>
            <p>Start exploring careers and add them to your bookmarks!</p>
            <p className="text-sm text-gray-500 mt-2">
              <em>Bookmarks are temporary and will be cleared when you refresh the page.</em>
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-600">
                You have <strong>{favorites?.length || 0}</strong> bookmarked item{(favorites?.length || 0) !== 1 ? 's' : ''}
              </p>
                <button 
                onClick={() => exportAllToPdf()}
                     className="btn btn-primary btn-sm flex items-center gap-2"
                disabled={!favorites || favorites.length === 0}
                   >
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                     </svg>
                Export All
                         </button>
            </div>
          </div>

          {/* Career Bookmarks Section */}
          {careerFavorites.length > 0 && (
            <div className="mb-8">
               <div className="mb-4">
                 <h2 className="text-2xl font-bold text-gray-800">Career Opportunities</h2>
               </div>
              
              <div className="grid-fixed-cards">
                {careerFavorites.map((career) => (
                  <div 
                    key={career.id} 
                    className={`card career-card ${hoveredItems.has(career.id) ? 'selected-card' : ''}`}
                    onMouseEnter={() => handleMouseEnter(career.id)}
                    onMouseLeave={() => handleMouseLeave(career.id)}
                  >
                    <div className="card-body flex flex-col h-full">
                      
                      {/* Header with image and title */}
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
                      
                      {/* Description */}
                      <div className="mb-4 flex-grow">
                        <p className="card-text text-sm text-gray-600 leading-relaxed">{career.description}</p>
                      </div>
                      
                      {/* Skills section */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-sm text-gray-700 mb-2">Required Skills:</h4>
                        <div className="flex flex-wrap gap-1">
                          {career.skills?.map((skill, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Education section */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-sm text-gray-700 mb-1">Education:</h4>
                        <p className="text-sm text-gray-600">{career.education}</p>
                      </div>
                      
                      {/* Salary and Learn More */}
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h4 className="font-semibold text-sm text-gray-700 mb-1">Salary Range:</h4>
                          <p className="text-lg font-bold text-primary">
                            {career.salaryRange || 'Not specified'}
                          </p>
                        </div>
                        <button className="btn btn-primary btn-sm">
                          Apply Now
                        </button>
                      </div>
                      
                      {/* Action buttons */}
                      <div className="flex justify-center items-center gap-4 pt-3 border-t border-gray-200 mt-4">
                        <button 
                          className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                          onClick={() => {
                            // Share functionality not working as required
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
                        
                          {editingNote === career.id ? (
                              <input
                                type="text"
                                value={notes[career.id] || ''}
                                onChange={(e) => handleNoteChange(career.id, e.target.value)}
                                placeholder="Add note..."
                            className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                autoFocus
                                onBlur={stopEditingNote}
                                onKeyPress={(e) => e.key === 'Enter' && stopEditingNote()}
                              />
                          ) : (
                            <button
                              onClick={() => startEditingNote(career.id)}
                            className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                              title={notes[career.id] ? notes[career.id] : "Add note"}
                            >
                                <span className="text-lg">📝</span>
                            </button>
                          )}
                        
                        <button 
                          className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-all duration-200 cursor-pointer"
                          onClick={() => exportToPdf(career.id)}
                          title="Export this career"
                        >
                          <span className="text-sm">📥</span>
                        </button>
                        
                        <button 
                          className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-200 cursor-pointer"
                          onClick={() => removeFromFavorites(career.id)}
                          title="Remove from bookmarks"
                        >
                          <svg 
                            width="20" 
                            height="20" 
                            viewBox="0 0 24 24" 
                            fill="currentColor"
                            className="bookmark-icon"
                          >
                            <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                          </svg>
                        </button>
                      </div>
                      
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resource Bookmarks Section */}
          {resourceFavorites.length > 0 && (
            <div className="mb-8">
               <div className="mb-4">
                 <h2 className="text-2xl font-bold text-gray-800">📚 Resources</h2>
               </div>
              
              <div className="grid-fixed-cards">
                {resourceFavorites.map((resource) => (
                  <div 
                    key={resource.id} 
                    className={`card h-full flex flex-col ${hoveredItems.has(resource.id) ? 'selected-card' : ''}`}
                    onMouseEnter={() => handleMouseEnter(resource.id)}
                    onMouseLeave={() => handleMouseLeave(resource.id)}
                  >
                    <div className="card-body flex flex-col flex-grow">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="card-title flex-1 mr-2">{resource.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${
                          resource.type === 'article' ? 'bg-blue-100 text-blue-800' :
                          resource.type === 'ebook' ? 'bg-green-100 text-green-800' :
                          resource.type === 'checklist' ? 'bg-yellow-100 text-yellow-800' :
                          resource.type === 'webinar' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {resource.type?.charAt(0)?.toUpperCase() + resource.type?.slice(1)}
                        </span>
                      </div>
                      
                      <p className="card-text flex-grow">{resource.description}</p>
                      
                       {/* Action buttons */}
                       <div className="flex justify-center items-center gap-4 pt-3 border-t border-gray-200 mt-4">
                           <a
                             href={resource.link}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                             title={resource.type === 'ebook' || resource.type === 'checklist' ? 'View PDF' : 'View Resource'}
                           >
                             <svg 
                               width="20" 
                               height="20" 
                               viewBox="0 0 24 24" 
                               fill="currentColor"
                               className="view-icon"
                             >
                               <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                             </svg>
                           </a>
                           
                             {editingNote === resource.id ? (
                                 <input
                                   type="text"
                                   value={notes[resource.id] || ''}
                                   onChange={(e) => handleNoteChange(resource.id, e.target.value)}
                                   placeholder="Add note..."
                             className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                   autoFocus
                                   onBlur={stopEditingNote}
                                   onKeyPress={(e) => e.key === 'Enter' && stopEditingNote()}
                                 />
                             ) : (
                               <button
                                 onClick={() => startEditingNote(resource.id)}
                             className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                                 title={notes[resource.id] ? notes[resource.id] : "Add note"}
                               >
                                   <span className="text-lg">📝</span>
                               </button>
                             )}
                         
                         <button 
                           className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition-all duration-200 cursor-pointer"
                           onClick={() => exportToPdf(resource.id)}
                           title="Export this resource"
                         >
                           <span className="text-sm">📥</span>
                         </button>
                           
                           <button 
                             className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-200 cursor-pointer"
                             onClick={() => removeFromFavorites(resource.id)}
                             title="Remove from bookmarks"
                           >
                             <svg 
                               width="20" 
                               height="20" 
                               viewBox="0 0 24 24" 
                               fill="currentColor"
                               className="bookmark-icon"
                             >
                               <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                             </svg>
                           </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Course Bookmarks Section */}
          {courseFavorites.length > 0 && (
            <div className="mb-8">
               <div className="mb-4">
                 <h2 className="text-2xl font-bold text-gray-800">🎓 Courses</h2>
               </div>
              
              <div className="grid-fixed-cards">
                {courseFavorites.map((course) => (
                  <div 
                    key={course.id} 
                    className={`card h-full flex flex-col ${hoveredItems.has(course.id) ? 'selected-card' : ''}`}
                    onMouseEnter={() => handleMouseEnter(course.id)}
                    onMouseLeave={() => handleMouseLeave(course.id)}
                  >
                    <div className="card-body flex flex-col flex-grow">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="card-title flex-1 mr-2">{course.title}</h3>
                        <div className="flex flex-wrap gap-1">
                          {course.tags?.map((tag, index) => (
                            <span 
                              key={index}
                              className={`text-xs px-2 py-1 rounded-full font-medium ${
                                tag === 'basic' ? 'bg-orange-100 text-orange-800' :
                                tag === 'advanced' ? 'bg-green-100 text-green-800' :
                                'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                          {course.userType && course.userType.length > 0 && (
                            <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full font-medium">
                              {course.userType.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-500 mb-2">{course.field}</p>
                      <p className="card-text flex-grow">{course.description}</p>
                      
                      {/* Action buttons */}
                      <div className="flex justify-center items-center gap-4 pt-3 border-t border-gray-200 mt-4">
                        <button 
                          className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                          onClick={() => navigate(`/course/${course.id}`)}
                          title="View course details"
                        >
                          <svg 
                            width="20" 
                            height="20" 
                            viewBox="0 0 24 24" 
                            fill="currentColor"
                            className="view-icon"
                          >
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                          </svg>
                        </button>
                        
                        {editingNote === course.id ? (
                            <input
                              type="text"
                              value={notes[course.id] || ''}
                              onChange={(e) => handleNoteChange(course.id, e.target.value)}
                              placeholder="Add note..."
                              className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                              autoFocus
                              onBlur={stopEditingNote}
                              onKeyPress={(e) => e.key === 'Enter' && stopEditingNote()}
                            />
                        ) : (
                          <button
                            onClick={() => startEditingNote(course.id)}
                            className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 cursor-pointer"
                            title={notes[course.id] ? notes[course.id] : "Add note"}
                          >
                              <span className="text-lg">📝</span>
                          </button>
                        )}
                        
                        <button 
                          className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-all duration-200 cursor-pointer"
                          onClick={() => exportToPdf(course.id)}
                          title="Export this course"
                        >
                          <span className="text-sm">📥</span>
                        </button>
                        
                        <button 
                          className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-all duration-200 cursor-pointer"
                          onClick={() => removeFromFavorites(course.id)}
                          title="Remove from bookmarks"
                        >
                          <svg 
                            width="20" 
                            height="20" 
                            viewBox="0 0 24 24" 
                            fill="currentColor"
                            className="bookmark-icon"
                          >
                            <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Bookmarks;
