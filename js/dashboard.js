// ========================================
// SmartFarm - Dashboard Module
// ========================================

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
});

// Update Dashboard Data
function updateDashboard() {
    updatePhDisplay();
    updateLastScan();
    updatePendingTasks();
    updateWeather();
}

// Update pH Display
function updatePhDisplay() {
    const phReadings = AppState.data.phReadings || [];
    const dashPhValue = document.getElementById('dashPhValue');
    const dashPhStatus = document.getElementById('dashPhStatus');
    
    if (phReadings.length > 0) {
        // Get latest reading
        const latest = phReadings[phReadings.length - 1];
        dashPhValue.textContent = latest.value;
        
        // Determine status
        if (latest.value >= 5.5 && latest.value <= 7.5) {
            dashPhStatus.textContent = 'Optimal';
            dashPhStatus.className = 'metric-status';
        } else if (latest.value < 5.5) {
            dashPhStatus.textContent = 'Too Acidic';
            dashPhStatus.className = 'metric-status danger';
        } else {
            dashPhStatus.textContent = 'Too Alkaline';
            dashPhStatus.className = 'metric-status warning';
        }
    } else {
        dashPhValue.textContent = '--';
        dashPhStatus.textContent = 'No data';
        dashPhStatus.className = 'metric-status';
    }
}

// Update Last Scan Display
function updateLastScan() {
    const scans = AppState.data.scans || [];
    const dashLastScan = document.getElementById('dashLastScan');
    const dashScanStatus = document.getElementById('dashScanStatus');
    
    if (scans.length > 0) {
        const latest = scans[scans.length - 1];
        dashLastScan.textContent = latest.disease;
        dashScanStatus.textContent = `${latest.confidence}% confidence`;
        
        // Update color based on health status
        if (latest.disease.toLowerCase().includes('healthy') || 
            latest.disease.toLowerCase().includes('no disease')) {
            dashScanStatus.className = 'metric-status';
        } else {
            dashScanStatus.className = 'metric-status danger';
        }
    } else {
        dashLastScan.textContent = 'No scans';
        dashScanStatus.textContent = '--';
        dashScanStatus.className = 'metric-status';
    }
}

// Update Pending Tasks Count
function updatePendingTasks() {
    const tasks = AppState.data.tasks || [];
    const pendingCount = tasks.filter(t => !t.completed).length;
    document.getElementById('dashPendingTasks').textContent = pendingCount;
}

// Update Weather Display
function updateWeather() {
    // Mock weather data
    const weatherConditions = [
        { temp: 28, condition: 'Sunny', icon: 'fa-sun' },
        { temp: 24, condition: 'Partly Cloudy', icon: 'fa-cloud-sun' },
        { temp: 22, condition: 'Cloudy', icon: 'fa-cloud' },
        { temp: 26, condition: 'Clear Sky', icon: 'fa-sun' },
        { temp: 20, condition: 'Light Rain', icon: 'fa-cloud-rain' }
    ];
    
    // Use deterministic "random" based on date
    const today = new Date();
    const index = (today.getDate() + today.getMonth()) % weatherConditions.length;
    const weather = weatherConditions[index];
    
    const dashWeather = document.getElementById('dashWeather');
    const dashWeatherCondition = document.getElementById('dashWeatherCondition');
    const dashWeatherIcon = document.querySelector('.metric-icon.weather i');
    
    dashWeather.textContent = `${weather.temp}°C`;
    dashWeatherCondition.textContent = weather.condition;
    dashWeatherIcon.className = `fas ${weather.icon}`;
}

// Refresh Dashboard
function refreshDashboard() {
    updateDashboard();
}

// Export for global access
window.refreshDashboard = refreshDashboard;
