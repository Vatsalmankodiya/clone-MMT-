const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, 'src/pages/Booking/Booking.css');
let content = fs.readFileSync(filePath, 'utf8');

const additionalPolish = `
/* ════════ V5.1 POLISH ════════ */
.elite-review-grid {
    gap: 16px !important;
    margin-bottom: 24px !important;
}

.elite-review-item {
    background: rgba(255, 255, 255, 0.03) !important;
    padding: 16px 20px !important;
    border-radius: 12px !important;
    border: 1px solid rgba(255, 255, 255, 0.06) !important;
    box-shadow: none !important;
}

.review-entity-copy .val-text-lrg {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #e2e8f0 !important;
}

.info-header-v4 h3 {
    margin: 0 !important;
}

.policy-title {
    font-size: 15px !important;
    font-weight: 800 !important;
}
`;

fs.writeFileSync(filePath, content + '\n' + additionalPolish, 'utf8');
console.log('Appended additional polish successfully.');
