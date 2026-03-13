// ========================================
// SmartFarm - Disease Scanner Module
// ========================================

// Mock Disease Database
const diseaseDatabase = [
    {
        name: 'Healthy',
        confidence: 95,
        recommendation: 'Your plant appears to be healthy! Continue with regular watering and monitor for any changes.'
    },
    {
        name: 'Powdery Mildew',
        confidence: 89,
        recommendation: 'Apply a fungicide containing sulfur or neem oil. Improve air circulation and avoid overhead watering.'
    },
    {
        name: 'Late Blight',
        confidence: 92,
        recommendation: 'Remove and destroy infected plants immediately. Apply copper-based fungicide. Avoid working with wet plants.'
    },
    {
        name: 'Bacterial Spot',
        confidence: 85,
        recommendation: 'Remove infected leaves. Apply copper bactericide. Ensure proper spacing between plants for airflow.'
    },
    {
        name: 'Tomato Mosaic Virus',
        confidence: 78,
        recommendation: 'Remove and destroy infected plants. Disinfect tools. This virus can persist in soil, rotate crops.'
    },
    {
        name: 'Early Blight',
        confidence: 91,
        recommendation: 'Remove lower infected leaves. Apply fungicide. Mulch around plants to prevent soil splash.'
    },
    {
        name: 'Leaf Miner',
        confidence: 87,
        recommendation: 'Remove affected leaves. Use yellow sticky traps. Introduce parasitic wasps as natural predators.'
    },
    {
        name: 'Aphid Infestation',
        confidence: 94,
        recommendation: 'Spray with water to dislodge. Apply insecticidal soap or neem oil. Introduce ladybugs.'
    }
];

// Initialize Disease Scanner
document.addEventListener('DOMContentLoaded', () => {
    initializeScanner();
});

// Initialize Scanner
function initializeScanner() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const cameraBtn = document.getElementById('cameraBtn');
    const newScanBtn = document.getElementById('newScanBtn');
    
    // Upload zone click
    uploadZone.addEventListener('click', () => {
        fileInput.click();
    });
    
    // File input change
    fileInput.addEventListener('change', handleFileSelect);
    
    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });
    
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });
    
    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            processImage(files[0]);
        }
    });
    
    // Camera button
    cameraBtn.addEventListener('click', toggleCamera);
    
    // New scan button
    newScanBtn.addEventListener('click', resetScanner);
    
    // Load scan history
    loadScanHistory();
}

// Handle File Selection
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        processImage(file);
    }
}

// Process Image
function processImage(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showToast('Please select an image file', 'error');
        return;
    }
    
    // Show loading
    showToast('Analyzing image...', 'warning');
    
    // Read file
    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = e.target.result;
        analyzeImage(imageData);
    };
    reader.readAsDataURL(file);
}

// Analyze Image (Mock AI)
function analyzeImage(imageData) {
    // Simulate AI processing delay
    setTimeout(() => {
        // Get random disease result
        const result = diseaseDatabase[Math.floor(Math.random() * diseaseDatabase.length)];
        
        // Display result
        displayResult(imageData, result);
        
        // Save to history
        saveScanResult(imageData, result);
        
        showToast('Scan complete!', 'success');
    }, 2000);
}

// Display Result
function displayResult(imageData, result) {
    const uploadSection = document.querySelector('.upload-section');
    const resultSection = document.getElementById('scanResult');
    const resultImage = document.getElementById('resultImage');
    const diseaseName = document.getElementById('diseaseName');
    const confidence = document.getElementById('confidence');
    const recommendation = document.getElementById('recommendation');
    
    // Set result data
    resultImage.src = imageData;
    diseaseName.textContent = result.name;
    confidence.textContent = `${result.confidence}%`;
    recommendation.textContent = result.recommendation;
    
    // Update status colors
    if (result.name.toLowerCase().includes('healthy')) {
        diseaseName.classList.add('healthy');
    } else {
        diseaseName.classList.remove('healthy');
    }
    
    // Show result section
    uploadSection.style.display = 'none';
    resultSection.hidden = false;
}

// Save Scan Result
function saveScanResult(imageData, result) {
    const scan = {
        id: Date.now(),
        image: imageData,
        disease: result.name,
        confidence: result.confidence,
        recommendation: result.recommendation,
        date: new Date().toISOString()
    };
    
    AppState.data.scans.unshift(scan);
    
    // Keep only last 10 scans
    if (AppState.data.scans.length > 10) {
        AppState.data.scans = AppState.data.scans.slice(0, 10);
    }
    
    saveState();
    loadScanHistory();
    
    // Update dashboard
    refreshDashboard();
}

// Load Scan History
function loadScanHistory() {
    const historyList = document.getElementById('scanHistory');
    const scans = AppState.data.scans || [];
    
    if (scans.length === 0) {
        historyList.innerHTML = '<p class="empty-state">No scans yet. Upload an image to get started.</p>';
        return;
    }
    
    historyList.innerHTML = scans.slice(0, 4).map(scan => `
        <div class="history-card">
            <img src="${scan.image}" alt="${scan.disease}">
            <div class="history-card-info">
                <h4>${scan.disease}</h4>
                <p>${scan.confidence}% - ${formatDate(scan.date)}</p>
            </div>
        </div>
    `).join('');
}

// Toggle Camera
function toggleCamera() {
    const cameraBtn = document.getElementById('cameraBtn');
    const video = document.getElementById('cameraFeed');
    
    if (video.hidden) {
        // Start camera
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
            .then(stream => {
                video.srcObject = stream;
                video.hidden = false;
                cameraBtn.innerHTML = '<i class="fas fa-camera"></i> Capture';
                cameraBtn.onclick = capturePhoto;
            })
            .catch(err => {
                showToast('Could not access camera', 'error');
            });
    } else {
        // Capture photo
        capturePhoto();
    }
}

// Capture Photo
function capturePhoto() {
    const video = document.getElementById('video');
    const canvas = document.getElementById('cameraCanvas');
    const cameraBtn = document.getElementById('cameraBtn');
    
    // Draw video frame to canvas
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    // Get image data
    const imageData = canvas.toDataURL('image/jpeg');
    
    // Stop camera
    const stream = video.srcObject;
    const tracks = stream.getTracks();
    tracks.forEach(track => track.stop());
    
    video.hidden = true;
    cameraBtn.innerHTML = '<i class="fas fa-camera"></i> Use Camera';
    cameraBtn.onclick = toggleCamera;
    
    // Analyze captured image
    analyzeImage(imageData);
}

// Reset Scanner
function resetScanner() {
    const uploadSection = document.querySelector('.upload-section');
    const resultSection = document.getElementById('scanResult');
    const fileInput = document.getElementById('fileInput');
    
    resultSection.hidden = true;
    uploadSection.style.display = 'block';
    fileInput.value = '';
}

// Export for global access
window.processImage = processImage;
