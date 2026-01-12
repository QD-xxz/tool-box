/* ===================================
   JSON Formatter & Validator - JavaScript
   =================================== */

// DOM Elements
let elements = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM elements
    elements = {
        jsonInput: document.getElementById('jsonInput'),
        jsonOutput: document.getElementById('jsonOutput'),
        indentSize: document.getElementById('indentSize'),
        statusMessage: document.getElementById('statusMessage')
    };
});

// Format JSON
function formatJSON() {
    const input = elements.jsonInput.value.trim();
    
    if (!input) {
        showStatus('Please enter JSON data', 'error');
        return;
    }
    
    try {
        // Parse JSON to validate
        const parsed = JSON.parse(input);
        
        // Get indentation preference
        const indent = elements.indentSize.value === 'tab' ? '\t' : parseInt(elements.indentSize.value);
        
        // Format JSON
        const formatted = JSON.stringify(parsed, null, indent);
        
        // Display formatted JSON
        elements.jsonOutput.textContent = formatted;
        
        // Show success message
        showStatus('✓ JSON is valid and formatted successfully!', 'success');
        
    } catch (error) {
        // Show error message
        elements.jsonOutput.textContent = `// Error: ${error.message}\n\n${input}`;
        showStatus(`✗ Invalid JSON: ${error.message}`, 'error');
    }
}

// Minify JSON
function minifyJSON() {
    const input = elements.jsonInput.value.trim();
    
    if (!input) {
        showStatus('Please enter JSON data', 'error');
        return;
    }
    
    try {
        // Parse JSON to validate
        const parsed = JSON.parse(input);
        
        // Minify JSON (no whitespace)
        const minified = JSON.stringify(parsed);
        
        // Display minified JSON
        elements.jsonOutput.textContent = minified;
        
        // Show success message with size info
        const originalSize = input.length;
        const minifiedSize = minified.length;
        const savings = ((1 - minifiedSize / originalSize) * 100).toFixed(1);
        
        showStatus(`✓ JSON minified successfully! Size reduced by ${savings}% (${originalSize} → ${minifiedSize} bytes)`, 'success');
        
    } catch (error) {
        // Show error message
        elements.jsonOutput.textContent = `// Error: ${error.message}\n\n${input}`;
        showStatus(`✗ Invalid JSON: ${error.message}`, 'error');
    }
}

// Clear all
function clearAll() {
    elements.jsonInput.value = '';
    elements.jsonOutput.textContent = '// Formatted JSON will appear here';
    hideStatus();
}

// Copy output
function copyOutput() {
    const output = elements.jsonOutput.textContent;
    
    if (output && !output.startsWith('//')) {
        copyToClipboard(output, event.target);
    } else {
        Toast.warning('No valid JSON to copy');
    }
}

// Show status message
function showStatus(message, type) {
    elements.statusMessage.textContent = message;
    elements.statusMessage.style.display = 'block';
    
    // Set color based on type
    if (type === 'success') {
        elements.statusMessage.style.backgroundColor = 'var(--success-color)';
        elements.statusMessage.style.color = 'white';
    } else if (type === 'error') {
        elements.statusMessage.style.backgroundColor = 'var(--danger-color)';
        elements.statusMessage.style.color = 'white';
    } else {
        elements.statusMessage.style.backgroundColor = 'var(--bg-tertiary)';
        elements.statusMessage.style.color = 'var(--text-primary)';
    }
}

// Hide status message
function hideStatus() {
    elements.statusMessage.style.display = 'none';
}

// Auto-format on input (debounced)
let formatTimeout;
elements.jsonInput?.addEventListener('input', function() {
    clearTimeout(formatTimeout);
    formatTimeout = setTimeout(() => {
        // Auto-validate without formatting
        const input = elements.jsonInput.value.trim();
        if (input) {
            try {
                JSON.parse(input);
                showStatus('✓ Valid JSON', 'success');
            } catch (error) {
                showStatus(`✗ ${error.message}`, 'error');
            }
        } else {
            hideStatus();
        }
    }, 1000);
});

