/* ===================================
   CSS Shadow Generator - JavaScript
   =================================== */

// State Management
let shadowState = {
    type: 'box', // 'box' or 'text'
    hOffset: 10,
    vOffset: 10,
    blur: 20,
    spread: 0,
    color: '#000000',
    opacity: 0.5,
    inset: false
};

// DOM Elements
let elements = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM elements
    elements = {
        boxShadowBtn: document.getElementById('boxShadowBtn'),
        textShadowBtn: document.getElementById('textShadowBtn'),
        hOffset: document.getElementById('hOffset'),
        vOffset: document.getElementById('vOffset'),
        blur: document.getElementById('blur'),
        spread: document.getElementById('spread'),
        shadowColor: document.getElementById('shadowColor'),
        shadowColorHex: document.getElementById('shadowColorHex'),
        opacity: document.getElementById('opacity'),
        inset: document.getElementById('inset'),
        hOffsetValue: document.getElementById('hOffsetValue'),
        vOffsetValue: document.getElementById('vOffsetValue'),
        blurValue: document.getElementById('blurValue'),
        spreadValue: document.getElementById('spreadValue'),
        opacityValue: document.getElementById('opacityValue'),
        cssOutput: document.getElementById('cssOutput'),
        boxPreview: document.getElementById('boxPreview'),
        textPreview: document.getElementById('textPreview'),
        spreadGroup: document.getElementById('spreadGroup'),
        insetGroup: document.getElementById('insetGroup')
    };

    // Event Listeners
    elements.boxShadowBtn.addEventListener('click', () => switchShadowType('box'));
    elements.textShadowBtn.addEventListener('click', () => switchShadowType('text'));
    
    elements.hOffset.addEventListener('input', updateHOffset);
    elements.vOffset.addEventListener('input', updateVOffset);
    elements.blur.addEventListener('input', updateBlur);
    elements.spread.addEventListener('input', updateSpread);
    elements.shadowColor.addEventListener('input', updateColor);
    elements.shadowColorHex.addEventListener('input', updateColorFromHex);
    elements.opacity.addEventListener('input', updateOpacity);
    elements.inset.addEventListener('change', updateInset);

    // Initial render
    updateShadow();
});

// Switch Shadow Type
function switchShadowType(type) {
    shadowState.type = type;
    
    if (type === 'box') {
        elements.boxShadowBtn.classList.add('btn-primary');
        elements.boxShadowBtn.classList.remove('btn-secondary');
        elements.textShadowBtn.classList.remove('btn-primary');
        elements.textShadowBtn.classList.add('btn-secondary');
        
        elements.spreadGroup.style.display = 'block';
        elements.insetGroup.style.display = 'block';
        elements.boxPreview.style.display = 'block';
        elements.textPreview.style.display = 'none';
    } else {
        elements.textShadowBtn.classList.add('btn-primary');
        elements.textShadowBtn.classList.remove('btn-secondary');
        elements.boxShadowBtn.classList.remove('btn-primary');
        elements.boxShadowBtn.classList.add('btn-secondary');
        
        elements.spreadGroup.style.display = 'none';
        elements.insetGroup.style.display = 'none';
        elements.boxPreview.style.display = 'none';
        elements.textPreview.style.display = 'block';
    }
    
    updateShadow();
}

// Update Functions
function updateHOffset(e) {
    shadowState.hOffset = parseInt(e.target.value);
    elements.hOffsetValue.textContent = shadowState.hOffset;
    updateShadow();
}

function updateVOffset(e) {
    shadowState.vOffset = parseInt(e.target.value);
    elements.vOffsetValue.textContent = shadowState.vOffset;
    updateShadow();
}

function updateBlur(e) {
    shadowState.blur = parseInt(e.target.value);
    elements.blurValue.textContent = shadowState.blur;
    updateShadow();
}

function updateSpread(e) {
    shadowState.spread = parseInt(e.target.value);
    elements.spreadValue.textContent = shadowState.spread;
    updateShadow();
}

function updateColor(e) {
    shadowState.color = e.target.value;
    elements.shadowColorHex.value = shadowState.color;
    updateShadow();
}

function updateColorFromHex(e) {
    const hex = e.target.value;
    if (/^#[0-9A-F]{6}$/i.test(hex)) {
        shadowState.color = hex;
        elements.shadowColor.value = hex;
        updateShadow();
    }
}

function updateOpacity(e) {
    shadowState.opacity = parseFloat(e.target.value);
    elements.opacityValue.textContent = shadowState.opacity;
    updateShadow();
}

function updateInset(e) {
    shadowState.inset = e.target.checked;
    updateShadow();
}

// Generate Shadow CSS
function generateShadowCSS() {
    const { hOffset, vOffset, blur, spread, color, opacity, inset, type } = shadowState;
    
    // Convert hex to rgba
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    const rgba = `rgba(${r}, ${g}, ${b}, ${opacity})`;
    
    if (type === 'box') {
        const insetStr = inset ? 'inset ' : '';
        return `box-shadow: ${insetStr}${hOffset}px ${vOffset}px ${blur}px ${spread}px ${rgba};`;
    } else {
        return `text-shadow: ${hOffset}px ${vOffset}px ${blur}px ${rgba};`;
    }
}

// Update Shadow Preview and Output
function updateShadow() {
    const css = generateShadowCSS();
    
    // Update CSS output
    elements.cssOutput.textContent = css;
    
    // Update preview
    if (shadowState.type === 'box') {
        elements.boxPreview.style.boxShadow = css.replace('box-shadow: ', '').replace(';', '');
    } else {
        elements.textPreview.style.textShadow = css.replace('text-shadow: ', '').replace(';', '');
    }
}

// Copy Code Function
function copyCode() {
    const code = elements.cssOutput.textContent;
    copyToClipboard(code, document.querySelector('.copy-button'));
}

