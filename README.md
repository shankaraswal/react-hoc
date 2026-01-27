# React Features Demo

A React application demonstrating Higher-Order Components (HOC) patterns, modal functionality, and routing. This project showcases advanced React concepts through a family member management interface.

## Project Overview

This application demonstrates React HOC patterns by creating wrapped components that share common functionality while maintaining individual characteristics. Each family member (Parent, ChildA, ChildB) has unique properties but shares the same interaction patterns through the HOC wrapper.

## Project Architecture

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Application header with navigation
│   ├── Nav.js          # Main navigation component
│   ├── Footer.js       # Footer component
│   ├── Counter.js      # Counter functionality
│   └── Copy.js         # Array generation utility
├── HOC/                # Higher-Order Components
│   ├── HocComponent.js # Main HOC wrapper (Family)
│   └── WrappedComponents/
│       ├── ParentHoc.js  # Adult family member
│       ├── ChildAHoc.js  # Infant family member
│       └── ChildBHoc.js  # Kid family member
├── Modal/              # Modal component and styles
│   ├── Modal.js        # Reusable modal component
│   └── Modal.css       # Modal styling
├── App.js              # Main application component
├── App.css             # Application styles
└── index.js            # Application entry point
```

### Architecture Diagram

```
App Component
├── Router (React Router DOM)
│   ├── Header Component
│   ├── Nav Component
│   └── Route Components
│       ├── /parent → ParentHoc (wrapped by Family HOC)
│       ├── /childa → ChildAHoc (wrapped by Family HOC)
│       └── /childb → ChildBHoc (wrapped by Family HOC)
└── Copy Component

Family HOC Structure:
┌─────────────────────────────────────┐
│ Family HOC (HocComponent.js)        │
│ ├── State Management (age, modal)   │
│ ├── Modal Controls                  │
│ ├── Age Increment Logic             │
│ └── Wraps Individual Components     │
│     ├── ParentHoc (Adult)           │
│     ├── ChildAHoc (Infant)          │
│     └── ChildBHoc (Kid)             │
└─────────────────────────────────────┘
```

## Features

- **Higher-Order Components (HOC)**: Demonstrates the Family HOC pattern that wraps individual components
- **Modal System**: Reusable modal component with show/hide functionality
- **Routing**: React Router DOM implementation with navigation
- **State Management**: Component-level state management for age tracking
- **Responsive Design**: Bootstrap-based responsive UI components

## Getting Started

### Prerequisites

- Node.js (version 12 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd react-features
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Available Scripts

### `npm start`

Runs the app in development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.<br />
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

## Usage

1. **Navigation**: Use the navigation bar to switch between different family members (Parent, ChildA, ChildB)
2. **Age Increment**: Click the "Fire" button to increment each family member's age
3. **Modal Interaction**: Click "Open Modal" to view detailed information in a modal dialog
4. **Responsive Design**: The application adapts to different screen sizes

## Technology Stack

- **React**: ^16.11.0
- **React Router DOM**: ^5.1.2
- **Create React App**: 3.2.0
- **Bootstrap**: For responsive styling
- **CSS3**: Custom styling and animations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).