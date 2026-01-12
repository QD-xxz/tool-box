/* ===================================
   PX to REM Converter - JavaScript
   =================================== */

// State Management
let converterState = {
    baseFontSize: 16
};

// DOM Elements
let elements = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM elements
    elements = {
        baseFontSize: document.getElementById('baseFontSize'),
        pxInput: document.getElementById('pxInput'),
        remOutput: document.getElementById('remOutput'),
        remInput: document.getElementById('remInput'),
        pxOutput: document.getElementById('pxOutput'),
        tableBody: document.getElementById('tableBody')
    };

    // Event Listeners
    elements.baseFontSize.addEventListener('input', updateBaseFontSize);
    elements.pxInput.addEventListener('input', convertPxToRem);
    elements.remInput.addEventListener('input', convertRemToPx);

    // Initial conversion and table generation
    convertPxToRem();
    convertRemToPx();
    generateConversionTable();
});

// Update Base Font Size
function updateBaseFontSize() {
    const value = parseFloat(elements.baseFontSize.value);
    if (value > 0) {
        converterState.baseFontSize = value;
        convertPxToRem();
        convertRemToPx();
        generateConversionTable();
    }
}

// Convert PX to REM
function convertPxToRem() {
    const pxValue = parseFloat(elements.pxInput.value);
    if (!isNaN(pxValue)) {
        const remValue = pxValue / converterState.baseFontSize;
        elements.remOutput.value = remValue.toFixed(4) + 'rem';
    } else {
        elements.remOutput.value = '';
    }
}

// Convert REM to PX
function convertRemToPx() {
    const remValue = parseFloat(elements.remInput.value);
    if (!isNaN(remValue)) {
        const pxValue = remValue * converterState.baseFontSize;
        elements.pxOutput.value = pxValue.toFixed(2) + 'px';
    } else {
        elements.pxOutput.value = '';
    }
}

// Copy Functions
function copyRem() {
    const value = elements.remOutput.value;
    if (value) {
        copyToClipboard(value, event.target);
    }
}

function copyPx() {
    const value = elements.pxOutput.value;
    if (value) {
        copyToClipboard(value, event.target);
    }
}

// Generate Conversion Table
function generateConversionTable() {
    const commonValues = [
        { px: 8, use: 'Small spacing, icons' },
        { px: 12, use: 'Small text, captions' },
        { px: 14, use: 'Secondary text' },
        { px: 16, use: 'Body text (base)' },
        { px: 18, use: 'Large body text' },
        { px: 20, use: 'Small headings' },
        { px: 24, use: 'H4 headings' },
        { px: 28, use: 'H3 headings' },
        { px: 32, use: 'H2 headings' },
        { px: 36, use: 'H1 headings' },
        { px: 40, use: 'Large headings' },
        { px: 48, use: 'Display text' },
        { px: 56, use: 'Hero text' },
        { px: 64, use: 'Extra large display' }
    ];

    let tableHTML = '';
    commonValues.forEach(item => {
        const remValue = (item.px / converterState.baseFontSize).toFixed(4);
        tableHTML += `
            <tr style="border-bottom: 1px solid var(--border-color);">
                <td style="padding: var(--spacing-sm); font-weight: 600;">${item.px}px</td>
                <td style="padding: var(--spacing-sm); color: var(--primary-color); font-family: var(--font-mono);">${remValue}rem</td>
                <td style="padding: var(--spacing-sm); color: var(--text-secondary);">${item.use}</td>
            </tr>
        `;
    });

    elements.tableBody.innerHTML = tableHTML;
}

