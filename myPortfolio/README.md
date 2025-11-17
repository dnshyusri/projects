
# My Portfolio

A beautiful and responsive personal portfolio website built with React and Vite.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Navigation**: Smooth scrolling navigation with sticky header
- **Dynamic Components**: Built with modern React components
- **Contact Form**: Interactive contact form to get in touch
- **Skills Section**: Showcase your technical skills
- **Project Showcase**: Display your best projects
- **Professional Design**: Modern gradient design with smooth animations

## Project Structure

```
myPortfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── About.jsx & About.css
│   │   ├── Projects.jsx & Projects.css
│   │   ├── Skills.jsx & Skills.css
│   │   ├── Contact.jsx & Contact.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx & App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Installation

1. Navigate to the project directory:
```bash
cd myPortfolio
```

2. Install dependencies:
```bash
npm install
```

## Running the Project

### Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Customization

### Update Your Information
- Edit the `Hero` component to change your introduction
- Update the `About` section with your bio
- Add your projects in the `Projects` component
- Update your skills in the `Skills` component
- Add your social links in the `Footer` component

### Styling
Each component has its own CSS file. You can customize:
- Colors: Change the gradient colors in `Header.css` and `Contact.css`
- Fonts: Modify the font settings in `index.css`
- Layout: Adjust the grid and flexbox properties

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern CSS features
- **JavaScript ES6+** - Modern JavaScript

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.
