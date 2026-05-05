const fs = require('fs');
const path = require('path');

const files = [
  'src/pages/Bus/Bus.js',
  'src/pages/Trains/Trains.js',
  'src/pages/Hotels/Hotels.js',
  'src/pages/Flights/Flights.js',
  'src/pages/Packages/HolidayPackages.js',
  'src/pages/Cabs/CabBooking/CabBookingPage.js'
];

files.forEach(file => {
  const absolutePath = path.resolve(__dirname, file);
  if (!fs.existsSync(absolutePath)) {
    console.log('Missing File:', file);
    return;
  }
  
  let content = fs.readFileSync(absolutePath, 'utf8');
  
  // Remove import DatePriceStrip
  content = content.replace(/import\s+DatePriceStrip\s+from\s+['"][^'"]+['"];?\s*\r?\n?/g, '');
  
  // Try to remove <div className="mmt-container"> wrapper and component
  const dateStripWrapperPattern = /<div className="mmt-container">\s*<DatePriceStrip[^>]*?\/>\s*<\/div>/g;
  content = content.replace(dateStripWrapperPattern, '');

  // fallback to just removing <DatePriceStrip ... />
  const dateStripPattern2 = /<DatePriceStrip[^>]*?\/>/g;
  content = content.replace(dateStripPattern2, '');

  fs.writeFileSync(absolutePath, content, 'utf8');
  console.log('Cleaned file:', file);
});

console.log('Removed DatePriceStrip from all files successfully.');
