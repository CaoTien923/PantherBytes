# NextStep Navigator

A comprehensive career guidance platform designed to help students, graduates, and professionals explore career paths, access educational resources, and make informed career decisions.

## 1. Project Overview

NextStep Navigator is a responsive web application built with React that serves as a career exploration and guidance platform. The application provides personalized career recommendations, educational resources, and interactive tools to help users navigate their professional journey.

### 1.1 Key Features

- **Career Bank**: Explore diverse career opportunities with detailed information about roles, skills, education requirements, and salary ranges
- **Interest-Based Quiz**: Personalized career recommendations based on user interests and preferences
- **Educational Resources**: Access to courses, multimedia content, and learning materials across various fields
- **Admission Guidance**: Expert guidance for college and university admissions
- **Success Stories**: Inspiring stories from successful professionals
- **Resource Library**: Articles, eBooks, checklists, and webinars
- **Multimedia Content**: Video tutorials and interactive learning materials
- **Bookmark System**: Save favorite careers, courses, and resources
- **User Context Management**: Personalized experience based on user type (student, graduate, professional)

## 2. Technical Architecture

### 2.1 Frontend Stack
- **React 19.1.1** - Modern React with latest features
- **React Router DOM 7.8.2** - Client-side routing
- **CSS3** - Custom styling with CSS variables and responsive design
- **JavaScript ES6+** - Modern JavaScript features

### 2.2 Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── BackToTop.jsx
│   ├── Breadcrumb.jsx
│   ├── ClockLocation.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Navbar.jsx
│   └── VisitorCounter.jsx
├── contexts/            # React Context for state management
│   ├── FavoritesContext.js
│   └── UserContext.js
├── pages/              # Main application pages
│   ├── About.jsx
│   ├── Admission.jsx
│   ├── Bookmarks.jsx
│   ├── CareerBank.jsx
│   ├── Contact.jsx
│   ├── CourseDetail.jsx
│   ├── CourseTest.jsx
│   ├── Feedback.jsx
│   ├── Home.jsx
│   ├── Landing.jsx
│   ├── Multimedia.jsx
│   ├── Quiz.jsx
│   ├── Resources.jsx
│   └── Stories.jsx
├── assets/             # Static assets
│   ├── images/
│   └── resources/
├── App.js              # Main application component
├── index.js            # Application entry point
└── index.css           # Global styles

public/
├── data/               # JSON data files
│   ├── about.json
│   ├── careers.json
│   ├── contact.json
│   ├── course.json
│   ├── courseDetail.json
│   ├── menus.json
│   ├── multimedia.json
│   ├── quiz.json
│   ├── resources.json
│   └── stories.json
├── images/             # Image assets
└── index.html          # HTML template
```

## 3. Getting Started

### 3.1 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (version 14.0 or higher)
- **npm** (version 6.0 or higher) or **yarn**

### 3.2 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PantherBytes_ResponsiveWebDev_final\ version
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### 3.3 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 4. Data Structure

The application uses JSON files for data management:

### 4.1 Career Data (`public/data/careers.json`)
Contains career information including:
- Job titles and descriptions
- Required skills and education
- Salary ranges
- Career categories
- User type suitability

### 4.2 Course Data (`public/data/course.json`)
Educational content organized by:
- Course fields (IT, Business, Healthcare, Engineering, Creative Arts)
- User type targeting
- Skill tags and difficulty levels

### 4.3 User Types
The application supports three user types:
- **Student**: Current students exploring career options
- **Graduate**: Recent graduates seeking employment
- **Professional**: Working professionals looking to advance or change careers

## 5. Design Assumptions

### 5.1 User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Progressive Enhancement**: Core functionality works without JavaScript
- **User-Centric**: Personalized content based on user type and preferences

### 5.2 Content Strategy
- **Educational Focus**: Emphasis on learning and skill development
- **Career Guidance**: Practical, actionable career advice
- **Resource-Rich**: Comprehensive library of educational materials
- **Community-Driven**: Success stories and peer experiences

### 5.3 Technical Assumptions
- **Modern Browsers**: Support for ES6+ features and modern CSS
- **Client-Side Rendering**: Single Page Application architecture
- **Static Data**: JSON-based data management (no backend required)
- **Progressive Web App**: Potential for PWA features in future iterations

## 6. Configuration

### 6.1 Environment Variables
No environment variables are required for basic functionality. The application uses static data files.

### 6.2 Customization
- **Styling**: Modify `src/index.css` for global styles
- **Components**: Update individual component files in `src/components/`
- **Data**: Edit JSON files in `public/data/` to modify content
- **Routing**: Update routes in `src/App.js`

## 7. Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 8. Contributing

### 8.1 Team Members
- **Tran Thi Bao Trang** - UX/UI Designer
- **Ho Hoang Sang** - Front-End Developer
- **Nguyen Cao Tien** - Data Analyst
- **Nguyen Dinh Thuy** - Back-End Support

### 8.2 Development Guidelines
1. Follow React best practices and component patterns
2. Maintain responsive design principles
3. Ensure accessibility compliance
4. Test across different browsers and devices
5. Update documentation for new features

## 9. License

This project is developed as part of a university initiative for educational purposes.

## 10. Contact

For questions or support, contact the development team:
- Email: dcode9925@gmail.com
- Project Repository: [GitHub Repository URL]

## 11. Future Enhancements

- **Backend Integration**: API endpoints for dynamic data management
- **User Authentication**: User accounts and personalized dashboards
- **Advanced Analytics**: Career path tracking and progress monitoring
- **Social Features**: Community forums and peer networking
- **Mobile App**: Native mobile application development
- **AI Integration**: Machine learning for personalized recommendations

---

**NextStep Navigator** - Empowering career decisions through technology and guidance.