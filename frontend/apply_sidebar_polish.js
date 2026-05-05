const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, 'src/pages/Booking/Booking.css');
let content = fs.readFileSync(filePath, 'utf8');

const additionalPolish = `
/* ════════ V5.3 SIDEBAR POLISH ════════ */

/* Enhance the standard summary row layout */
.summary-row {
    font-size: 14px !important;
    margin-bottom: 14px !important;
    color: rgba(255,255,255,0.7) !important;
}

.summary-row > span:last-child, 
.summary-row > strong:last-child {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #f8fafc !important;
}

.coupon-discount-row { color: #34d399 !important; }
.coupon-discount-row > span:last-child { color: #34d399 !important; }

/* The Total Box */
.summary-row.total-box {
    margin-top: 24px !important;
    padding: 20px !important;
    background: linear-gradient(90deg, rgba(25,35,50,0.8), rgba(15,22,35,0.9)) !important;
    border-radius: 16px !important;
    border: 1px solid rgba(255,255,255,0.08) !important;
    box-shadow: inset 0 2px 10px rgba(0,0,0,0.2) !important;
}

.summary-row.total-box span:first-child {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #fff !important;
}

.total-amt {
    font-size: 24px !important;
    font-weight: 900 !important;
    color: #38bdf8 !important;
}

/* Enhancing the Offers title */
.label-text-dim {
    font-size: 13px !important;
    font-weight: 850 !important;
    letter-spacing: 0.1em !important;
    text-transform: uppercase !important;
    color: rgba(255,255,255,0.4) !important;
    margin-bottom: 16px !important;
}

/* Elite Status Pill inside SmartCouponSection (Green Badge) */
.elite-status-pill {
    padding: 16px !important;
    border-radius: 14px !important;
}

/* Coupon Input Row */
.promo-inline-row {
    display: flex !important;
    gap: 12px !important;
    align-items: stretch !important;
}

.promo-inline-input {
    min-height: 48px !important;
    border-radius: 12px !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    letter-spacing: 0.05em !important;
    background: rgba(10,15,25,0.6) !important;
}

.promo-inline-btn {
    min-height: 48px !important;
    padding: 0 24px !important;
    font-size: 13px !important;
    font-weight: 900 !important;
    letter-spacing: 0.05em !important;
    border-radius: 12px !important;
}

/* Remove coupon styling */
button.clear-all-link {
    color: #ef4444 !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.05em !important;
    margin-top: 14px !important;
    background: transparent !important;
    border: none !important;
    cursor: pointer !important;
    display: block !important;
}

button.clear-all-link:hover {
    color: #f87171 !important;
    text-decoration: underline !important;
}

/* Applied status text */
.coupon-feedback {
    font-size: 13px !important;
    font-weight: 800 !important;
    margin-top: 10px !important;
}
.coupon-feedback.success { color: #34d399 !important; }
.coupon-feedback.error { color: #f87171 !important; }

/* Coupon chips */
.coupon-chip {
    padding: 8px 16px !important;
    border-radius: 999px !important;
    background: rgba(56, 189, 248, 0.05) !important;
    border: 1px solid rgba(56, 189, 248, 0.2) !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #38bdf8 !important;
    letter-spacing: 0.05em !important;
}
`;

fs.writeFileSync(filePath, content + '\n' + additionalPolish, 'utf8');
console.log('Appended sidebar polish successfully.');
