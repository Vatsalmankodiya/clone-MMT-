const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, 'src/pages/Booking/Booking.css');
let content = fs.readFileSync(filePath, 'utf8');

// Strip out any previous v5 overrides if they exist so we can safely re-run
content = content.replace(/\/\* ════════ V5 PROPER REDESIGN OVERRIDES ════════ \*\/[\s\S]*$/, '');

const v5Overrides = `
/* ════════ V5 PROPER REDESIGN OVERRIDES ════════ */

.unified-booking-flow { 
    font-size: 14px !important; 
}

/* Gorgeous Stepper Redesign */
.breadcrumb-steps { 
    gap: 0 !important; 
    justify-content: space-between !important; 
    background: linear-gradient(180deg, rgba(16,24,39,0.9), rgba(10,15,26,0.98)) !important;
    border: 1px solid rgba(125,211,252,0.15) !important;
    border-radius: 16px !important;
    padding: 8px 16px !important;
    margin-bottom: 24px !important;
    max-width: 100% !important;
    box-shadow: 0 10px 30px rgba(0,0,0,0.4) !important;
}

.breadcrumb-item {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 8px 12px !important;
    gap: 10px !important;
    border-radius: 0 !important;
    flex: auto !important;
}

.breadcrumb-item:hover {
    transform: none !important;
}

.step-num { 
    width: 28px !important; 
    height: 28px !important; 
    border-radius: 50% !important; 
    font-size: 13px !important; 
    font-weight: 800 !important; 
}

.step-text { 
    font-size: 13px !important; 
    letter-spacing: 0.03em !important; 
    text-transform: uppercase !important; 
}

/* Hide clunky old connectors, use natural flex spacing */
.connector-line { display: none !important; }

/* Modern Premium Card Layouts */
.card-v4 {
    padding: 24px !important;
    border-radius: 16px !important;
    background: linear-gradient(180deg, rgba(20,28,40,0.96), rgba(12,18,28,0.99)) !important;
    border: 1px solid rgba(255,255,255,0.06) !important;
    box-shadow: 0 12px 30px rgba(0,0,0,0.4) !important;
    margin-bottom: 24px !important;
}

.card-v4 h3 { 
    font-size: 18px !important; 
    margin-bottom: 20px !important; 
    color: #fff !important; 
    letter-spacing: 0.01em !important; 
}

/* Tighter, sleeker inputs */
.elite-input, .elite-select {
    padding: 12px 14px !important;
    font-size: 14px !important;
    border-radius: 12px !important;
    background: rgba(8,12,20,0.6) !important;
    border: 1px solid rgba(255,255,255,0.1) !important;
}

/* Review Indicator Component Restyling */
.elite-route-indicator {
    padding: 24px 20px !important;
    background: rgba(0,0,0,0.2) !important;
    border-radius: 14px !important;
    border: 1px solid rgba(255,255,255,0.03) !important;
}

.city-code-lrg { 
    font-size: 28px !important; 
    color: #fff !important; 
    letter-spacing: 0 !important;
}

.time-val-lrg { 
    font-size: 22px !important; 
    color: #60a5fa !important; 
}

.station-name-mini { 
    font-size: 11px !important; 
    opacity: 0.7 !important; 
}

/* Sidebar Box Refinements */
.summary-card-v4 {
    padding: 20px !important;
    border-radius: 16px !important;
    background: linear-gradient(180deg, rgba(16,24,39,0.9), rgba(10,16,28,0.9)) !important;
}

.total-amt { 
    font-size: 24px !important; 
    color: #60a5fa !important; 
}

.btn-elite-primary {
    padding: 14px 24px !important;
    font-size: 14px !important;
    min-height: 48px !important;
    border-radius: 14px !important;
}
`;

fs.writeFileSync(filePath, content + '\n' + v5Overrides, 'utf8');
console.log('Appended V5 Proper Redesign overrides successfully.');
