import React, { useEffect, useState } from 'react';

const VisitorCounter = () => {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const KEY = 'nsn_visitor_count';
    let current = parseInt(localStorage.getItem(KEY), 10);

    if (isNaN(current)) {
      current = 1;
    } else {
      current += 1;
    }

    localStorage.setItem(KEY, String(current));
    setCount(current);
  }, []);

  return (
    <div className="visitor-counter">
      <span className="visitor-icon">👥</span>
      <span className="visitor-text">Visitors: {count}</span>
    </div>
  );
};

export default VisitorCounter;
