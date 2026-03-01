# Setup Guide - Old Student Association Website

This guide will help you set up and run the Old Student Association website on your local machine.

## Prerequisites

Before you begin, make sure you have the following installed on your computer:

- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

To check if you have them installed, open your terminal/command prompt and run:

```bash
node --version
npm --version
```

## Installation Steps

### Step 1: Navigate to the Project Directory

Open your terminal/command prompt and navigate to the project folder:

```bash
cd c:\Users\HP\Desktop\old_student_association
```

### Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

This will download and install React, React Router, and other necessary dependencies. It may take a few minutes.

### Step 3: Start the Development Server

Once installation is complete, start the application:

```bash
npm start
```

The application will automatically open in your default browser at `http://localhost:3000`

If it doesn't open automatically, manually open your browser and go to:

```
http://localhost:3000
```

## Navigating the Website

Once the application is running, you can explore:

1. **Home Page** (`/`) - Overview of the school and association
   - School information and statistics
   - Recent events preview
   - Executive committee members
   - Call to action sections

2. **Events Page** (`/events`) - Browse all events
   - Filter by upcoming or past events
   - View event cards with details
   - Click on any event to see full details

3. **Event Detail Pages** (`/events/:id`) - Individual event information
   - Full event description
   - Photo gallery (click images to view full size)
   - Event metadata (date, location, attendees)

4. **Portal** (`/portal`) - Alumni management system
   - **My Profile Tab**: Create and update your alumni profile
   - **Newsletters Tab**: Read recent newsletters
   - **My Events Tab**: View registered events

## Testing the Features

### Profile Management

1. Go to the Portal page
2. Fill out the profile form with your information
3. Click "Save Profile"
4. Your data will be saved in browser's local storage
5. Refresh the page - your data will still be there!

### Gallery Feature

1. Go to any event detail page
2. Click on any image in the gallery
3. View the full-size image in a modal
4. Click the × button or outside the image to close

### Newsletter Section

1. Go to Portal > Newsletters tab
2. Browse through the newsletter archive
3. Click "Read Full Newsletter" to expand

## Building for Production

When you're ready to create a production build:

```bash
npm run build
```

This creates an optimized production build in the `build` folder, which can be deployed to any web hosting service.

## Customizing the Website

### Modifying Content

All dummy data is stored in:

```
src/data/dummyData.js
```

You can edit:

- School information
- Events
- Statistics
- Executive committee members
- Newsletters

### Changing Colors/Styling

Main styles are in:

```
src/App.css
src/components/Header.css
src/components/Footer.css
```

The primary color scheme uses:

- Primary Blue: `#3b82f6`
- Dark Blue: `#1e3a8a`
- Dark Background: `#1e293b`

### Adding New Pages

1. Create a new component in `src/pages/`
2. Import it in `src/App.js`
3. Add a new route in the `<Routes>` section

## Troubleshooting

### Port 3000 is already in use

If you get an error that port 3000 is in use:

- The terminal will ask if you want to use a different port - press 'Y'
- Or, manually stop the process using port 3000

### Module not found errors

Run:

```bash
npm install
```

again to ensure all dependencies are installed.

### Clear browser cache

If you see old content after making changes:

- Press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac) to hard refresh

## Project Structure

```
old_student_association/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── EventCard.jsx
│   │   ├── Gallery.jsx
│   │   └── Newsletter.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Events.jsx
│   │   ├── EventDetail.jsx
│   │   └── Portal.jsx
│   ├── data/
│   │   └── dummyData.js    # All dummy data
│   ├── App.js              # Main app component
│   ├── App.css             # Global styles
│   ├── index.js            # Entry point
│   └── index.css           # Base styles
├── package.json            # Dependencies & scripts
└── README.md               # Project overview
```

## Browser Support

This application works best on:

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Next Steps

To prepare this for deployment:

1. Replace dummy data with real information
2. Connect to a backend API for data persistence
3. Add authentication for the portal
4. Set up a database for storing user profiles
5. Deploy to a hosting service (Netlify, Vercel, or AWS)

## Support

For issues or questions:

- Check the console for error messages (Press F12 in browser)
- Ensure Node.js and npm are up to date
- Verify all dependencies are installed with `npm install`

---

**Happy coding!** 🚀
