import React, { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';

const Contact = () => {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetch('/data/contact.json')
      .then((res) => res.json())
      .then(setContact)
      .catch((err) => console.error('Failed to load contact.json', err));
  }, []);

  if (!contact) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/home' }, { label: 'Contact' }]} />

      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with our team for support, questions, or collaboration opportunities.</p>
      </div>

      <div className="grid grid-cols-2 gap-6">

        <div className="space-y-6">
          <div className="card h-full">
            <div className="card-body">
              <h2 className="text-primary">Contact Information</h2>
              <div className="space-y-4">
                <div className="p-4 bg-light rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">📧 Email</h3>
                  <p className="text-primary">{contact.contactInfo.email}</p>
                </div>
                <div className="p-4 bg-light rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">📞 Phone</h3>
                  <p className="text-primary">{contact.contactInfo.phone}</p>
                </div>
                <div className="p-4 bg-light rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">📍 Address</h3>
                  <p>{contact.contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Google Map */}
          <div className="card h-full">
            <div className="card-body">
              <h2 className="text-primary">Our Location</h2>
              <div className="rounded-lg overflow-hidden">
                <iframe
                  src={contact.map.embedUrl}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Google Map"
                  className="w-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
