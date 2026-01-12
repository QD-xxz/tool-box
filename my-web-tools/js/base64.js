/* ===================================
   Image to Base64 Converter - JavaScript
   =================================== */

// DOM Elements
let elements = {};
let currentImage = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM elements
    elements = {
        uploadArea: document.getElementById('uploadArea'),
        fileInput: document.getElementById('fileInput'),
        imageInfo: document.getElementById('imageInfo'),
        fileName: document.getElementById('fileName'),
        fileSize: document.getElementById('fileSize'),
        imageDimensions: document.getElementById('imageDimensions'),
        fileType: document.getElementById('fileType'),
        previewCard: document.getElementById('previewCard'),
        imagePreview: document.getElementById('imagePreview'),
        outputCard: document.getElementById('outputCard'),
        outputFormat: document.getElementById('outputFormat'),
        base64Output: document.getElementById('base64Output'),
        base64Size: document.getElementById('base64Size')
    };

    // Event Listeners
    elements.uploadArea.addEventListener('click', () => elements.fileInput.click());
    elements.fileInput.addEventListener('change', handleFileSelect);
    elements.outputFormat.addEventListener('change', updateOutput);

    // Drag and Drop
    elements.uploadArea.addEventListener('dragover', handleDragOver);
    elements.uploadArea.addEventListener('dragleave', handleDragLeave);
    elements.uploadArea.addEventListener('drop', handleDrop);
});

// Handle File Select
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        processImage(file);
    }
}

// Handle Drag Over
function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    elements.uploadArea.classList.add('dragover');
}

// Handle Drag Leave
function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    elements.uploadArea.classList.remove('dragover');
}

// Handle Drop
function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    elements.uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        processImage(file);
    } else {
        Toast.error('Please drop a valid image file');
    }
}

// Process Image
function processImage(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        Toast.error('Please select a valid image file');
        return;
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
        Toast.error('File size exceeds 5MB limit');
        return;
    }

    // Store current image
    currentImage = file;

    // Display file info
    displayFileInfo(file);

    // Read and convert image
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64String = e.target.result;
        
        // Display preview
        displayPreview(base64String);
        
        // Generate output
        generateOutput(base64String, file.type);
        
        Toast.success('Image converted successfully!');
    };
    reader.onerror = function() {
        Toast.error('Failed to read image file');
    };
    reader.readAsDataURL(file);
}

// Display File Info
function displayFileInfo(file) {
    elements.fileName.textContent = file.name;
    elements.fileSize.textContent = formatFileSize(file.size);
    elements.fileType.textContent = file.type;

    // Get image dimensions
    const img = new Image();
    img.onload = function() {
        elements.imageDimensions.textContent = `${img.width} × ${img.height}px`;
    };
    img.src = URL.createObjectURL(file);

    // Show info section
    elements.imageInfo.style.display = 'block';
}

// Display Preview
function displayPreview(base64String) {
    elements.imagePreview.src = base64String;
    elements.previewCard.style.display = 'block';
}

// Generate Output
function generateOutput(base64String, mimeType) {
    const format = elements.outputFormat.value;
    let output = '';

    switch (format) {
        case 'datauri':
            output = base64String;
            break;
        case 'plain':
            output = base64String.split(',')[1];
            break;
        case 'css':
            output = `background-image: url('${base64String}');`;
            break;
        case 'html':
            output = `<img src="${base64String}" alt="Image">`;
            break;
    }

    elements.base64Output.textContent = output;
    elements.base64Size.textContent = formatFileSize(output.length);
    elements.outputCard.style.display = 'block';
}

// Update Output Format
function updateOutput() {
    if (currentImage) {
        const reader = new FileReader();
        reader.onload = function(e) {
            generateOutput(e.target.result, currentImage.type);
        };
        reader.readAsDataURL(currentImage);
    }
}

// Copy Base64
function copyBase64() {
    const output = elements.base64Output.textContent;
    
    if (output) {
        copyToClipboard(output, event.target);
    } else {
        Toast.warning('Please upload an image first');
    }
}

// Format File Size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

