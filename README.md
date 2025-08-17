# Reader's Hub

A modern, responsive Medium.com-inspired React application for reading and sharing stories and ideas.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Medium-inspired UI**: Clean, minimalist design inspired by Medium.com
- **Component-based Architecture**: Modular React components with separate CSS files
- **Interactive Elements**: Article cards with clap, bookmark, and share functionality
- **Trending Section**: Featured articles with numbered listing
- **Sidebar Content**: Topic discovery, author suggestions, and recently saved articles
- **Mobile Navigation**: Hamburger menu for mobile devices

## Project Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.js
│   │   └── Header.css
│   ├── HeroSection/
│   │   ├── HeroSection.js
│   │   └── HeroSection.css
│   ├── MainContent/
│   │   ├── MainContent.js
│   │   └── MainContent.css
│   ├── ArticleList/
│   │   ├── ArticleList.js
│   │   └── ArticleList.css
│   ├── ArticleCard/
│   │   ├── ArticleCard.js
│   │   └── ArticleCard.css
│   ├── Sidebar/
│   │   ├── Sidebar.js
│   │   └── Sidebar.css
│   └── Footer/
│       ├── Footer.js
│       └── Footer.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## Components Overview

### Header
- Navigation with logo and menu items
- Responsive mobile navigation with hamburger menu
- Sign in and Get Started buttons

### Hero Section
- Large title and subtitle
- Call-to-action button
- Animated geometric shapes illustration
- Fully responsive layout

### Article List
- Trending articles section
- Numbered article cards
- Load more functionality

### Article Card
- Author information with avatar
- Article title and excerpt
- Reading time and category tags
- Interactive buttons (clap, bookmark, share)

### Sidebar
- Topic discovery tags
- Who to follow suggestions
- Recently saved articles
- Footer links

### Footer
- Simple footer with essential links
- Responsive design

## Technologies Used

- **React**: Frontend framework
- **CSS3**: Styling with separate CSS files
- **Responsive Design**: Mobile-first approach
- **Flexbox & Grid**: Modern CSS layout techniques

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd readers-hub
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App

## Design Features

### Color Scheme
- Primary: #FFC017 (Medium's yellow)
- Text: #292929 (Dark gray)
- Secondary Text: #6b6b6b (Medium gray)
- Accent: #1a8917 (Green for links and buttons)

### Typography
- Font Family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'
- Responsive font sizes
- Proper line heights for readability

### Responsive Breakpoints
- Mobile: 480px and below
- Tablet: 768px and below
- Desktop: 1024px and above

## Customization

### Adding New Articles
Articles are currently stored as mock data in `ArticleList.js`. To add new articles, modify the `articles` array with your content.

### Styling
Each component has its own CSS file. Modify the respective `.css` files to customize the appearance.

### Adding New Components
1. Create a new folder in `src/components/`
2. Add the component `.js` file
3. Add the component `.css` file
4. Import and use in the appropriate parent component

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Design inspired by [Medium.com](https://medium.com)
- Built with Create React App
- Icons and animations created with CSS
