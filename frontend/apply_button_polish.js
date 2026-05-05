const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, 'src/pages/Booking/Booking.css');
let content = fs.readFileSync(filePath, 'utf8');

const additionalPolish = `
/* ════════ V5.2 BUTTON POLISH ════════ */
.booking-actions-shell {
    margin-top: 24px !important;
    padding-top: 24px !important;
    gap: 20px !important;
    border-top: 1px solid rgba(255, 255, 255, 0.06) !important;
}

.btn-elite-outline {
    font-size: 14px !important;
    font-weight: 850 !important;
    min-height: 52px !important;
    padding: 14px 32px !important;
    border-radius: 14px !important;
    letter-spacing: 0.08em !important;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02)) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    color: #e2e8f0 !important;
    text-transform: uppercase !important;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2) !important;
}

.btn-elite-outline:hover {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03)) !important;
    border-color: rgba(255, 255, 255, 0.25) !important;
    color: #ffffff !important;
}

.btn-elite-primary {
    font-size: 14px !important;
    font-weight: 850 !important;
    min-height: 52px !important;
    padding: 14px 32px !important;
    border-radius: 14px !important;
    letter-spacing: 0.08em !important;
}
`;

fs.writeFileSync(filePath, content + '\n' + additionalPolish, 'utf8');
console.log('Appended button polish successfully.');
