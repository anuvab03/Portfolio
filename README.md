# Anuvab Mazumder's Portfolio

A modern, responsive portfolio website built with React featuring smooth animations, interactive components, and production-quality code.

## 📋 Project Overview

This portfolio showcases professional skills, projects, and experience in Computer Science, AI/ML, and Web Development. The site features a modern design with smooth animations, responsive layout, and interactive elements.

## ✨ Features

### Core Features
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**: 
  - Hero section entrance animations
  - Floating profile image animation
  - Social icon hover and scale effects
  - Smooth scroll behavior
  - Interactive project cards

### Sections
- **Navigation**: Fixed header with responsive mobile menu
- **Hero Section**: Eye-catching introduction with CTA buttons and social links
- **About Section**: Professional background and key statistics
- **Skills Section**: Organized skills by category (Frontend, Backend, AI/ML, Tools)
- **Projects Section**: Featured projects with descriptions and technology tags
- **Contact Section**: Contact information and contact form
- **Footer**: Quick links and social media

### UI/UX Enhancements
- Dark mode theme with gradient backgrounds
- Hover effects on all interactive elements
- Animated social media icons with tooltips
- Scroll indicators and animations
- Modern gradient buttons
- Loading animations and transitions

## 🛠 Technologies Used

### Frontend
- **React 18**: Component-based UI library
- **CSS3**: Modern styling with animations and gradients
- **JavaScript ES6+**: Modern JavaScript features
- **Responsive Design**: Mobile-first approach with media queries

### Development Tools
- **Create React App**: React development environment
- **npm**: Package manager
- **ESLint**: Code quality

## 📦 Installation

Prerequisites:
- Node.js (v14 or higher)
- npm (v6 or higher)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/anuvab03/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## 🚀 Running the Application

### Development Mode
```bash
npm start
```
Runs the app in development mode with hot reloading. Changes will automatically reflect in the browser.

### Production Build
```bash
npm build
```
Builds the app for production. The build is optimized and minified.

### Running Tests
```bash
npm test
```
Runs the test suite in interactive watch mode.

### Linting
```bash
npm run lint
```
Checks code quality and style consistency.

## 📚 Project Structure

```
Portfolio/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── components/
│   │   ├── Navigation.jsx   # Navigation component
│   │   ├── Hero.jsx         # Hero section
│   │   ├── About.jsx        # About section
│   │   ├── Skills.jsx       # Skills section
│   │   ├── Projects.jsx     # Projects showcase
│   │   ├── Contact.jsx      # Contact section
│   │   ├── Footer.jsx       # Footer component
│   │   ├── SocialIcons.jsx  # Social media icons
│   │   └── *.css            # Component styles
│   ├── App.jsx              # Main app component
│   ├── App.css              # Global styles
│   ├── index.jsx            # React entry point
│   └── index.css            # Global CSS
├── package.json             # Dependencies and scripts
└── README.md               # Documentation
```

## 🎨 Customization

### Updating Portfolio Information

Edit the `siteProps` object in `src/App.jsx`:

```javascript
const siteProps = {
  name: 'Your Name',
  title: 'Your Title',
  description: 'Your description',
  email: 'your.email@example.com',
  phone: '+1 (555) 000-0000',
  location: 'Your Location',
  socialLinks: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourprofile',
    twitter: 'https://twitter.com/yourhandle',
    instagram: 'https://instagram.com/yourhandle',
  },
  // ... more configuration
};
```

### Changing Theme Colors

Update CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #2b6cb0;
  --secondary-color: #00c9ff;
  --accent-color: #c0a631;
  /* ... more variables */
}
```

### Adding Projects

Edit the `projectsData` array in `src/components/Projects.jsx` to add new projects.

### Updating Skills

Modify the `skillsData` array in `src/components/Skills.jsx` to add or remove skills.

## 🧪 Testing

Test files follow the naming convention `ComponentName.test.jsx`.

### Example Test Structure
```javascript
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  });
});
```

## 🎯 Code Quality

### Best Practices Implemented
- **Component-based architecture**: Modular and reusable components
- **CSS-in-JS**: Organized styling with CSS files per component
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized animations and lazy loading
- **Accessibility**: Semantic HTML and ARIA attributes
- **Code Comments**: Comprehensive documentation of complex sections
- **Consistent Naming**: Clear variable and function names
- **ES6+ Features**: Modern JavaScript syntax

## 🌐 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Connect your GitHub repository
4. Vercel will automatically build and deploy your site

### Deploy to Netlify
1. Build the project: `npm build`
2. Deploy the `build` folder to Netlify

### Deploy to GitHub Pages
1. Add to `package.json`: `"homepage": "https://yourusername.github.io/Portfolio"`
2. Install gh-pages: `npm install gh-pages --save-dev`
3. Add deploy scripts to `package.json`
4. Run: `npm run deploy`

## 🔄 Future Enhancements

### Planned Features
- [ ] Blog section with latest articles
- [ ] Dark/Light mode toggle
- [ ] Testimonials/Reviews section
- [ ] Interactive skills visualization
- [ ] Advanced form validation with email backend
- [ ] Internationalization (i18n) support
- [ ] Performance optimizations (code splitting, lazy loading)
- [ ] Analytics integration
- [ ] SEO improvements (meta tags, schema markup)
- [ ] CMS integration for easy content management
- [ ] Automated portfolio generation from API
- [ ] Real-time notifications

## 📝 Important Files

- **App.jsx**: Main application component with siteProps configuration
- **SocialIcons.jsx**: Animated social media icons with hover effects
- **Hero.css**: Hero section styles with animations
- **components/*.css**: Component-specific styles

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9
```

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Animations not showing
Ensure CSS files are properly imported and check browser compatibility.

## 📞 Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Contact: [anuvab@example.com](mailto:anuvab@example.com)

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing library
- Contributors and supporters
- Inspiration from modern web design trends

---

**Built with ❤️ by Anuvab Mazumder**

**Version:** 1.0.0  
**Last Updated:** June 2026
