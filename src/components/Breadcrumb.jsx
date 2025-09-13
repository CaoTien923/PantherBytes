import React from "react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumb = ({ items }) => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);
  const autoItems = [
    { label: "Home", to: "/home" },
    ...pathnames.map((name, index) => {
      const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
      return { label: name.charAt(0).toUpperCase() + name.slice(1), to: routeTo };
    }),
  ];

  const crumbs = items || autoItems;

  return (
    <nav className="breadcrumb" aria-label="breadcrumb">
      <div className="container">
        <ul>
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li key={index}>
                {crumb.to && !isLast ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Breadcrumb;
