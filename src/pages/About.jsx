import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const About = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/data/about.json')
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error('Failed to load about.json', err));
  }, []);

  if (!data) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/home' }, { label: 'About' }]} />

      <div className="page-header">
        <h1>About NextStep Navigator</h1>
        <p>Empowering students and professionals to discover their career paths and achieve their dreams.</p>
      </div>

      <div className="grid grid-cols-1">
        {/* Meet the Team */}
        <div className="card">
          <div className="card-body">
            <h2 className="text-primary">Meet Our Team Members</h2>
            <div className="grid grid-cols-4 gap-4">
              {data.meetTheTeam?.map((member, index) => (
                <div key={index} className="p-4 border rounded-lg text-center">
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                    <img 
                      src={member.photo || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"} 
                      alt={member.fullName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face";
                      }}
                    />
                  </div>
                  <h3 className="font-bold text-lg">{member.fullName}</h3>
                  <p className="text-primary font-semibold">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-2 gap-6">
          <div className="card">
            <div className="card-body">
              <h2 className="text-primary">Our Mission</h2>
              <p className="text-lg">{data.mission}</p>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h2 className="text-primary">Our Vision</h2>
              <p className="text-lg">{data.vision}</p>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="card">
          <div className="card-body">
            <h2 className="text-primary">Our Story</h2>
            <p>{data.ourStory}</p>
          </div>
        </div>

       <div className="card">
          <div className="card-body">
            <h2 className="text-primary">Our Impact</h2>
            <div className="grid grid-cols-2">
              <div className="text-center p-4 bg-blue-100 text-blue-800 rounded-lg">
                <h3 className="text-2xl font-bold">10,000+</h3>
                <p>Users Served</p>
              </div>
              <div className="text-center p-4 bg-green-100 text-green-800 rounded-lg">
                <h3 className="text-2xl font-bold">500+</h3>
                <p>Career Profiles</p>
              </div>
              <div className="text-center p-4 bg-yellow-100 text-yellow-800 rounded-lg">
                <h3 className="text-2xl font-bold">2,500+</h3>
                <p>Success Stories</p>
              </div>
              <div className="text-center p-4 bg-purple-100 text-purple-800 rounded-lg">
                <h3 className="text-2xl font-bold">95%</h3>
                <p>User Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="card">
          <div className="card-body text-center">
            <h2 className="text-primary">Ready to Get Started?</h2>
            <p>Join thousands of students and professionals who have found their career path with us.</p>
            <div className="flex justify-center gap-4 mt-6">
              <Link to="/" className="btn btn-primary btn-lg">
                Get Started Today
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
