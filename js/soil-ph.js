// ========================================
// SmartFarm - Soil pH Module
// ========================================

// pH Interpretation
const phInterpretation = {
    getStatus: (value) => {
        if (value >= 5.5 && value <= 7.5) {
            return { text: 'Optimal', class: 'status-optimal' };
        } else if (value < 5.5) {
            return { text: 'Too Acidic', class: 'status-acidic' };
        } else {
            return { text: 'Too Alkaline', class: 'status-alkaline' };
        }
    },
    getRecommendation: (value, crop) => {
        if (value >= 5.5 && value <= 7.5) {
            return `The pH is optimal for ${crop || 'most crops'}. Maintain current soil conditions.`;
        } else if (value < 5.5) {
            return `Soil is too acidic for ${crop || 'most crops'}. Consider adding lime or wood ash to raise pH.`;
        } else {
            return `Soil is too alkaline for ${crop || 'most crops'}. Consider adding sulfur or organic matter to lower pH.`;
        }
    }
};

// Initialize Soil pH Module
document.addEventListener('DOMContentLoaded', () => {
    initializeSoilPh();
});

// Initialize Soil pH
function initializeSoilPh() {
    const phForm = document.getElementById('phForm');
    const phValueInput = document.getElementById('phValue');
    
    // Form submission
    phForm.addEventListener('submit', handlePhSubmit);
    
    // Live preview update
    phValueInput.addEventListener('input', updatePhPreview);
    
    // Load existing data
    loadPhHistory();
    updatePhDisplay();
}

// Handle pH Submit
function handlePhSubmit(e) {
    e.preventDefault();
    
    const phValue = parseFloat(document.getElementById('phValue').value);
    const phLocation = document.getElementById('phLocation').value;
    const phCrop = document.getElementById('phCrop').value;
    
    // Validate pH range
    if (phValue < 0 || phValue > 14) {
        showToast('pH value must be between 0 and 14', 'error');
        return;
    }
    
    // Create reading
    const reading = {
        id: Date.now(),
        value: phValue,
        location: phLocation,
        crop: phCrop,
        date: new Date().toISOString()
    };
    
    // Save reading
    AppState.data.phReadings.push(reading);
    saveState();
    
    // Update UI
    updatePhDisplay();
    loadPhHistory();
    refreshDashboard();
    
    // Show success
    showToast('pH reading saved successfully!', 'success');
    
    // Reset form
    phForm.reset();
}

// Update pH Preview
function updatePhPreview() {
    const value = parseFloat(document.getElementById('phValue').value);
    const preview = document.getElementById('phScalePreview');
    
    if (!isNaN(value) && value >= 0 && value <= 14) {
        // Calculate color based on pH
        const color = getPhColor(value);
        preview.style.background = color;
    } else {
        preview.style.background = 'linear-gradient(to bottom, #F44336, #FF9800, #4CAF50, #2196F3, #F44336)';
    }
}

// Get pH Color
function getPhColor(value) {
    if (value < 5.5) {
        // Acidic - red to orange
        const percent = ((5.5 - value) / 5.5) * 100;
        return `hsl(${30 - percent * 0.3}, 80%, 50%)`;
    } else if (value <= 7.5) {
        // Optimal - green
        return '#4CAF50';
    } else {
        // Alkaline - blue
        const percent = ((value - 7.5) / 6.5) * 100;
        return `hsl(${210 - percent * 0.5}, 70%, 50%)`;
    }
}

// Update pH Display
function updatePhDisplay() {
    const readings = AppState.data.phReadings || [];
    const phValueDisplay = document.getElementById('phValueDisplay');
    const phStatusText = document.getElementById('phStatusText');
    const phGaugeFill = document.getElementById('phGaugeFill');
    const phGaugeMarker = document.getElementById('phGaugeMarker');
    
    if (readings.length > 0) {
        const latest = readings[readings.length - 1];
        const value = latest.value;
        
        // Update display
        phValueDisplay.textContent = value.toFixed(1);
        
        // Update status
        const status = phInterpretation.getStatus(value);
        phStatusText.textContent = status.text;
        
        // Update gauge
        const percentage = (value / 14) * 100;
        phGaugeMarker.style.left = `calc(${percentage}% - 2px)`;
        
        // Update color based on status
        if (status.class === 'status-optimal') {
            phValueDisplay.style.color = 'var(--success)';
        } else if (status.class === 'status-acidic') {
            phValueDisplay.style.color = 'var(--warning)';
        } else {
            phValueDisplay.style.color = '#2196F3';
        }
    } else {
        phValueDisplay.textContent = '--';
        phValueDisplay.style.color = 'var(--primary)';
        phStatusText.textContent = 'No data';
        phGaugeMarker.style.left = '0%';
    }
}

// Load pH History
function loadPhHistory() {
    const tbody = document.getElementById('phHistoryBody');
    const readings = AppState.data.phReadings || [];
    
    if (readings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">No pH readings recorded yet.</td>
            </tr>
        `;
        return;
    }
    
    // Sort by date (newest first)
    const sorted = [...readings].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    tbody.innerHTML = sorted.map(reading => {
        const status = phInterpretation.getStatus(reading.value);
        return `
            <tr>
                <td>${formatDate(reading.date)}</td>
                <td><strong>${reading.value.toFixed(1)}</strong></td>
                <td>${reading.location}</td>
                <td>${capitalizeFirst(reading.crop)}</td>
                <td class="${status.class}">${status.text}</td>
            </tr>
        `;
    }).join('');
}

// Capitalize First Letter
function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Export for global access
window.getPhColor = getPhColor;
window.phInterpretation = phInterpretation;
