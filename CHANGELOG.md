# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-01-27

### Changed
- **BREAKING**: Renamed all family member components and routes for better clarity:
  - `Shankar` → `Parent` (Adult family member)
  - `Kuku` → `ChildA` (Infant family member) 
  - `Nikku` → `ChildB` (Kid family member)
- **BREAKING**: Updated route paths:
  - `/shan` → `/parent`
  - `/kuk` → `/childa`
  - `/nik` → `/childb`
- **BREAKING**: Renamed component files:
  - `ShankarHoc.js` → `ParentHoc.js`
  - `KukuHoc.js` → `ChildAHoc.js`
  - `NikkuHoc.js` → `ChildBHoc.js`
- Updated all component class names, display names, and references
- Updated navigation labels and ARIA attributes
- Updated documentation to reflect new naming convention
- Updated default route redirect to `/parent`

### Technical Changes
- All variable names, state properties, and component references updated
- Maintained case sensitivity throughout the codebase
- Updated JSDoc comments with new component names
- Updated all user-facing text and labels

## [0.2.0] - 2026-01-27

### Added
- Comprehensive README.md with project architecture and usage instructions
- DEV-STATUS.md with detailed project status, tech stack, and roadmap
- JSDoc comments throughout the codebase for better documentation
- Accessibility improvements (ARIA labels, semantic HTML, keyboard navigation)
- Error boundaries and 404 page handling in routing
- Search functionality structure in navigation component
- Display names for React components for better debugging

### Changed
- **BREAKING**: Renamed `double` prop to `incrementAge` for better clarity
- **BREAKING**: Renamed `modalbtn` prop to `openModal` for consistency
- Improved HOC component with better state management and prop naming
- Enhanced Modal component with proper accessibility attributes
- Updated all family member components with consistent structure and styling
- Improved Header component with better branding and accessibility
- Enhanced Navigation component with search functionality and better labels
- Converted App component from class to functional component
- Added default route redirect and 404 handling
- Improved Copy component with better documentation and optional display

### Removed
- Unused Counter.js component (empty file)
- Unused Footer.js component (empty file)
- Hardcoded "Album" references replaced with "React Features"
- Console.log statements from Copy component
- Unnecessary constructor in Modal component
- Unused imports (NavLink, Link) from App.js

### Fixed
- Missing accessibility attributes throughout the application
- Inconsistent prop naming between HOC and wrapped components
- Missing semantic HTML elements (main, role attributes)
- Broken links in Header component (now use proper href values)
- CSS class vs className inconsistencies (class -> className)
- Missing key props in potential list renderings
- Improved error handling in modal interactions

### Technical Improvements
- Better component organization and file structure
- Consistent naming conventions across all components
- Improved code comments and documentation
- Better separation of concerns in HOC pattern
- Enhanced reusability of Modal component
- Improved state management patterns
- Better prop validation preparation (ready for PropTypes)

### Documentation
- Added comprehensive project architecture documentation
- Created detailed development status tracking
- Improved inline code documentation
- Added usage examples and getting started guide
- Documented all component props and methods
- Added contributing guidelines

### Performance
- Removed unnecessary re-renders in state updates
- Improved component structure for better React DevTools debugging
- Optimized prop passing in HOC pattern

## [0.1.0] - Initial Release

### Added
- Basic React application with Create React App
- Higher-Order Component (HOC) pattern implementation
- Three family member components (Shankar, Kuku, Nikku)
- Modal functionality with show/hide capabilities
- React Router DOM integration
- Bootstrap-based responsive design
- Basic navigation between family members

---

**Note**: This changelog was created as part of the repository standardization process. Previous versions may not have been formally tracked.