/* ===================================
   Meta Tag Generator - JavaScript
   =================================== */

// DOM Elements
let elements = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM elements
    elements = {
        pageTitle: document.getElementById('pageTitle'),
        metaDescription: document.getElementById('metaDescription'),
        keywords: document.getElementById('keywords'),
        author: document.getElementById('author'),
        canonicalUrl: document.getElementById('canonicalUrl'),
        ogTitle: document.getElementById('ogTitle'),
        ogDescription: document.getElementById('ogDescription'),
        ogImage: document.getElementById('ogImage'),
        ogType: document.getElementById('ogType'),
        ogUrl: document.getElementById('ogUrl'),
        twitterCard: document.getElementById('twitterCard'),
        twitterTitle: document.getElementById('twitterTitle'),
        twitterDescription: document.getElementById('twitterDescription'),
        twitterImage: document.getElementById('twitterImage'),
        twitterSite: document.getElementById('twitterSite'),
        metaOutput: document.getElementById('metaOutput')
    };
});

// Generate Meta Tags
function generateMetaTags() {
    const data = {
        pageTitle: elements.pageTitle.value.trim(),
        metaDescription: elements.metaDescription.value.trim(),
        keywords: elements.keywords.value.trim(),
        author: elements.author.value.trim(),
        canonicalUrl: elements.canonicalUrl.value.trim(),
        ogTitle: elements.ogTitle.value.trim() || elements.pageTitle.value.trim(),
        ogDescription: elements.ogDescription.value.trim() || elements.metaDescription.value.trim(),
        ogImage: elements.ogImage.value.trim(),
        ogType: elements.ogType.value,
        ogUrl: elements.ogUrl.value.trim() || elements.canonicalUrl.value.trim(),
        twitterCard: elements.twitterCard.value,
        twitterTitle: elements.twitterTitle.value.trim() || elements.pageTitle.value.trim(),
        twitterDescription: elements.twitterDescription.value.trim() || elements.metaDescription.value.trim(),
        twitterImage: elements.twitterImage.value.trim() || elements.ogImage.value.trim(),
        twitterSite: elements.twitterSite.value.trim()
    };

    // Validate required fields
    if (!data.pageTitle) {
        Toast.error('Please enter a page title');
        return;
    }

    if (!data.metaDescription) {
        Toast.error('Please enter a meta description');
        return;
    }

    // Build meta tags HTML
    let metaTags = '<!-- Basic Meta Tags -->\n';
    metaTags += `<meta charset="UTF-8">\n`;
    metaTags += `<meta name="viewport" content="width=device-width, initial-scale=1.0">\n`;
    metaTags += `<title>${escapeHtml(data.pageTitle)}</title>\n`;
    metaTags += `<meta name="description" content="${escapeHtml(data.metaDescription)}">\n`;
    
    if (data.keywords) {
        metaTags += `<meta name="keywords" content="${escapeHtml(data.keywords)}">\n`;
    }
    
    if (data.author) {
        metaTags += `<meta name="author" content="${escapeHtml(data.author)}">\n`;
    }
    
    if (data.canonicalUrl) {
        metaTags += `<link rel="canonical" href="${escapeHtml(data.canonicalUrl)}">\n`;
    }

    // Open Graph Tags
    metaTags += '\n<!-- Open Graph Meta Tags -->\n';
    metaTags += `<meta property="og:title" content="${escapeHtml(data.ogTitle)}">\n`;
    metaTags += `<meta property="og:description" content="${escapeHtml(data.ogDescription)}">\n`;
    metaTags += `<meta property="og:type" content="${data.ogType}">\n`;
    
    if (data.ogUrl) {
        metaTags += `<meta property="og:url" content="${escapeHtml(data.ogUrl)}">\n`;
    }
    
    if (data.ogImage) {
        metaTags += `<meta property="og:image" content="${escapeHtml(data.ogImage)}">\n`;
        metaTags += `<meta property="og:image:width" content="1200">\n`;
        metaTags += `<meta property="og:image:height" content="630">\n`;
    }

    // Twitter Card Tags
    metaTags += '\n<!-- Twitter Card Meta Tags -->\n';
    metaTags += `<meta name="twitter:card" content="${data.twitterCard}">\n`;
    metaTags += `<meta name="twitter:title" content="${escapeHtml(data.twitterTitle)}">\n`;
    metaTags += `<meta name="twitter:description" content="${escapeHtml(data.twitterDescription)}">\n`;
    
    if (data.twitterImage) {
        metaTags += `<meta name="twitter:image" content="${escapeHtml(data.twitterImage)}">\n`;
    }
    
    if (data.twitterSite) {
        metaTags += `<meta name="twitter:site" content="${escapeHtml(data.twitterSite)}">\n`;
    }

    // Display generated tags
    elements.metaOutput.textContent = metaTags;
    
    // Show success message
    Toast.success('Meta tags generated successfully!');
}

// Copy Meta Tags
function copyMetaTags() {
    const output = elements.metaOutput.textContent;
    
    if (output && !output.startsWith('<!--')) {
        copyToClipboard(output, event.target);
    } else {
        Toast.warning('Please generate meta tags first');
    }
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Auto-fill OG and Twitter fields from basic fields
elements.pageTitle?.addEventListener('input', function() {
    if (!elements.ogTitle.value) {
        elements.ogTitle.value = this.value;
    }
    if (!elements.twitterTitle.value) {
        elements.twitterTitle.value = this.value;
    }
});

elements.metaDescription?.addEventListener('input', function() {
    if (!elements.ogDescription.value) {
        elements.ogDescription.value = this.value;
    }
    if (!elements.twitterDescription.value) {
        elements.twitterDescription.value = this.value;
    }
});

elements.canonicalUrl?.addEventListener('input', function() {
    if (!elements.ogUrl.value) {
        elements.ogUrl.value = this.value;
    }
});

elements.ogImage?.addEventListener('input', function() {
    if (!elements.twitterImage.value) {
        elements.twitterImage.value = this.value;
    }
});

