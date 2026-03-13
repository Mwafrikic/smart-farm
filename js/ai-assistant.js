// ========================================
// SmartFarm - AI Assistant Module
// ========================================

// AI Responses Database
const aiResponses = {
    greetings: [
        "Hello! How can I help you with your farm today?",
        "Hi there! I'm here to help with your farming questions.",
        "Welcome! What would you like to know about farming?"
    ],
    planting: {
        tomato: "Tomatoes are warm-season crops. Plant after last frost when soil temperature is at least 15°C (60°F). Best planting time: Late spring to early summer. They need 80-100 days to mature.",
        maize: "Maize (corn) is a warm-season crop. Plant in late spring when soil temperature reaches 15°C (60°F). Successive planting every 2-3 weeks ensures continuous harvest. Needs 60-100 days depending on variety.",
        wheat: "Wheat is a cool-season crop. Plant winter wheat in fall (6 weeks before first frost) for summer harvest. Spring wheat is planted as soon as soil can be worked. Needs 100-130 days.",
        rice: "Rice requires warm conditions. Plant in flooded paddies when water temperature reaches 20°C (68°F). In tropical regions, plant at start of rainy season. Needs 120-150 days.",
        potato: "Plant potatoes 2-4 weeks before last frost when soil temperature is above 7°C (45°F). They need 90-120 days. For storage potatoes, harvest after vines die back.",
        vegetables: "General planting guide:\n• Cool-season crops (lettuce, peas, spinach): Early spring or fall\n• Warm-season crops (tomatoes, peppers, beans): Late spring after frost\n• Root vegetables (carrots, beets): Early spring\n• Leafy greens: Multiple plantings every 2-3 weeks",
        seasonal: "Kenya Planting Calendar:\n• Short rains (Oct-Dec): Plant maize, beans, sorghum\n• Long rains (March-May): Plant maize, vegetables, cotton\n• Highland areas: Plant throughout growing season\n• Irrigated: Year-round vegetable production possible"
    },
    ph: {
        tomato: "Tomatoes prefer slightly acidic soil with a pH between 6.0 and 6.8. This range allows for optimal nutrient absorption.",
        maize: "Maize grows best in soil with a pH between 5.8 and 7.0. It can tolerate slightly acidic conditions.",
        wheat: "Wheat prefers a pH range of 6.0 to 7.0 for optimal growth and grain quality.",
        rice: "Rice thrives in slightly acidic to neutral soil, typically pH 5.5 to 7.0, especially in flooded conditions.",
        potato: "Potatoes prefer acidic soil with pH between 5.0 and 6.5. Acidic soil helps prevent scab disease.",
        default: "Most crops grow best in soil with pH between 5.5 and 7.5. This is the range where most nutrients are readily available."
    },
    diseases: {
        powdery: "Powdery mildew is a fungal disease that appears as white powdery spots on leaves. Treatment: improve air circulation, apply sulfur-based fungicide or neem oil, avoid overhead watering.",
        blight: "Late blight is a serious disease causing brown lesions on leaves. Treatment: remove infected plants immediately, apply copper fungicide, ensure good spacing for airflow.",
        rust: "Rust appears as orange or brown pustules on leaves. Treatment: remove infected leaves, apply fungicide, ensure proper spacing.",
        mosaic: "Mosaic virus causes mottled leaf patterns. Treatment: remove infected plants, control aphid vectors, use resistant varieties.",
        leaf: "Leaf miners create visible tunnels in leaves. Treatment: remove affected leaves, use yellow sticky traps, introduce parasitic wasps.",
        healthy: "Great news! Your plant appears healthy. Continue with regular care and monitor for any changes."
    },
    watering: {
        morning: "The best time to water is early morning (6-10 AM). This reduces evaporation and allows leaves to dry, preventing fungal diseases.",
        frequency: "Water frequency depends on soil type, weather, and crop. Generally, most crops need 1 inch of water per week. Check soil moisture before watering.",
        drought: "During drought conditions: water deeply but less frequently, apply mulch to retain moisture, water at soil level to minimize evaporation."
    },
    general: {
        fertilizing: "Best practices for fertilizing:\n1) Test soil first - know your NPK levels\n2) Apply based on crop needs\n3) Split applications for better uptake\n4) Avoid over-fertilizing\n\nOrganic options: compost, manure, bone meal, fish emulsion\nSynthetic: NPK fertilizers based on soil test results",
        harvesting: "General harvesting tips:\n• Harvest in morning for best quality\n• Use clean, sharp tools\n• Handle gently to avoid damage\n• Store properly (cool, dry place)\n• Check maturity indicators for each crop\n\nTomatoes: Pick when fully colored\nMaize: When silks turn brown\nWheat: When grain is hard\nPotatoes: After vines die back",
        soil: "To improve soil health:\n• Add organic matter (compost)\n• Practice crop rotation\n• Use cover crops\n• Minimize tillage\n• Test soil annually\n• Mulch to protect and nourish\n• Use compost tea for beneficial microbes",
        pests: "Integrated pest management:\n1) Identify pests correctly\n2) Use biological controls first\n3) Use traps and barriers\n4) Resort to chemical controls only when necessary\n5) Encourage beneficial insects (ladybugs, lacewings)",
        weather: "Weather affects farming significantly:\n• Check forecasts daily\n• Plan activities around weather\n• Protect crops from extreme conditions\n• Use rain gauges for irrigation decisions\n• In Kenya: Long rains (March-May), Short rains (Oct-Dec)"
    },
    crops: {
        acidic: "Crops that grow well in acidic soil (pH 5.0-6.0): blueberries, cranberries, potatoes, sweet potatoes, radishes, and carrots.",
        alkaline: "Crops that tolerate alkaline soil (pH 7.0-8.0): asparagus, beets, cabbage, cauliflower, and spinach.",
        default: "Choose crops based on your soil pH, climate, and market demand. Consider succession planting for continuous harvest.",
        kenya: "Popular crops in Kenya:\n• Maize: Staple food, plant in March-April and Oct-November\n• Beans: Protein source, rotate with maize\n• Tomatoes: High value, requires warm climate\n• Vegetables: Kale (sukuma wiki), cabbage, spinach\n• Coffee: High altitude areas\n• Tea: Cool, high altitude regions"
    }
};

// Get AI Response
function getAIResponse(question) {
    const q = question.toLowerCase();
    
    // Check for greetings
    if (isGreeting(q)) {
        return getRandomResponse(aiResponses.greetings);
    }
    
    // Check for planting questions
    if (q.includes('plant') || q.includes('sow') || q.includes('planting time') || q.includes('when to plant') || q.includes('season')) {
        return getPlantingResponse(q);
    }
    
    // Check for pH questions
    if (q.includes('ph') || q.includes('acid') || q.includes('alkaline') || q.includes('soil')) {
        return getPhResponse(q);
    }
    
    // Check for disease questions
    if (q.includes('disease') || q.includes('disease') || q.includes('treat')) {
        return getDiseaseResponse(q);
    }
    
    // Check for watering questions
    if (q.includes('water') || q.includes('irrigat')) {
        return getWateringResponse(q);
    }
    
    // Check for fertilizing questions
    if (q.includes('fertiliz') || q.includes('nutrient')) {
        return aiResponses.general.fertilizing;
    }
    
    // Check for harvesting questions
    if (q.includes('harvest') || q.includes('harvesting')) {
        return aiResponses.general.harvesting;
    }
    
    // Check for soil questions
    if (q.includes('soil health') || q.includes('improve soil')) {
        return aiResponses.general.soil;
    }
    
    // Check for pest questions
    if (q.includes('pest') || q.includes('insect')) {
        return aiResponses.general.pests;
    }
    
    // Check for weather questions
    if (q.includes('weather') || q.includes('rain')) {
        return aiResponses.general.weather;
    }
    
    // Check for crop recommendations
    if (q.includes('crop') || q.includes('plant') || q.includes('grow')) {
        return getCropResponse(q);
    }
    
    // Default response
    return getDefaultResponse();
}

// Check if greeting
function isGreeting(q) {
    const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy'];
    return greetings.some(g => q.includes(g));
}

// Get pH Response
function getPhResponse(q) {
    if (q.includes('tomato')) return aiResponses.ph.tomato;
    if (q.includes('maize') || q.includes('corn')) return aiResponses.ph.maize;
    if (q.includes('wheat')) return aiResponses.ph.wheat;
    if (q.includes('rice')) return aiResponses.ph.rice;
    if (q.includes('potato')) return aiResponses.ph.potato;
    if (q.includes('best') || q.includes('optimal') || q.includes('ideal')) return aiResponses.ph.default;
    
    // Check if we have current pH data
    const readings = AppState.data.phReadings || [];
    if (readings.length > 0) {
        const latest = readings[readings.length - 1];
        const crop = latest.crop || 'crops';
        return phInterpretation.getRecommendation(latest.value, crop);
    }
    
    return aiResponses.ph.default;
}

// Get Disease Response
function getDiseaseResponse(q) {
    if (q.includes('powdery')) return aiResponses.diseases.powdery;
    if (q.includes('blight')) return aiResponses.diseases.blight;
    if (q.includes('rust')) return aiResponses.diseases.rust;
    if (q.includes('mosaic')) return aiResponses.diseases.mosaic;
    if (q.includes('leaf miner') || q.includes('leaf')) return aiResponses.diseases.leaf;
    if (q.includes('healthy') || q.includes('no disease')) return aiResponses.diseases.healthy;
    
    // Check recent scans
    const scans = AppState.data.scans || [];
    if (scans.length > 0) {
        const latest = scans[0];
        return `Based on your last scan, ${latest.disease.toLowerCase()}. ${latest.recommendation}`;
    }
    
    return "I can help you identify and treat plant diseases. Describe the symptoms or upload a photo using the Disease Scanner.";
}

// Get Watering Response
function getWateringResponse(q) {
    if (q.includes('time') || q.includes('when') || q.includes('morning')) return aiResponses.watering.morning;
    if (q.includes('how often') || q.includes('frequency') || q.includes('much')) return aiResponses.watering.frequency;
    if (q.includes('drought') || q.includes('dry')) return aiResponses.watering.drought;
    if (q.includes('rain') || q.includes('rainy')) return "Check your soil moisture before watering after rain. Use rain gauges to determine how much water your crops have received.";
    
    return aiResponses.watering.frequency;
}

// Get Crop Response
function getCropResponse(q) {
    if (q.includes('acid') || q.includes('low ph')) return aiResponses.crops.acidic;
    if (q.includes('alkaline') || q.includes('high ph')) return aiResponses.crops.alkaline;
    if (q.includes('kenya') || q.includes('popular crops') || q.includes('common crops')) return aiResponses.crops.kenya;
    return aiResponses.crops.default;
}

// Get Planting Response
function getPlantingResponse(q) {
    if (q.includes('tomato')) return aiResponses.planting.tomato;
    if (q.includes('maize') || q.includes('corn')) return aiResponses.planting.maize;
    if (q.includes('wheat')) return aiResponses.planting.wheat;
    if (q.includes('rice')) return aiResponses.planting.rice;
    if (q.includes('potato')) return aiResponses.planting.potato;
    if (q.includes('vegetable')) return aiResponses.planting.vegetables;
    if (q.includes('kenya') || q.includes('africa') || q.includes('season')) return aiResponses.planting.seasonal;
    if (q.includes('best') || q.includes('when')) return aiResponses.planting.vegetables + '\n\n' + aiResponses.planting.seasonal;
    
    return "I can provide planting information for specific crops. Ask me about tomatoes, maize, wheat, rice, potatoes, or vegetables, or about planting seasons in Kenya.";
}

// Get Default Response
function getDefaultResponse() {
    const defaults = [
        "I'm not sure about that specific question, but I'm happy to help with crop diseases, soil pH, watering schedules, or general farming practices.",
        "Could you rephrase your question? I can help with plant diseases, soil health, watering, fertilizing, and other farming topics.",
        "That's a great question! I specialize in helping with crop diseases, soil pH management, and general farming advice. What would you like to know?"
    ];
    return getRandomResponse(defaults);
}

// Get Random Response from Array
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

// Initialize AI Assistant
document.addEventListener('DOMContentLoaded', () => {
    initializeAssistant();
});

// Initialize Assistant
function initializeAssistant() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const quickBtns = document.querySelectorAll('.quick-btn');
    
    // Send button click
    sendBtn.addEventListener('click', handleSendMessage);
    
    // Enter key press
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
    
    // Quick question buttons
    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.dataset.question;
            handleSendMessage(question);
        });
    });
}

// Handle Send Message
function handleSendMessage(question = null) {
    const chatInput = document.getElementById('chatInput');
    const message = question || chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addUserMessage(message);
    
    // Clear input
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Get AI response after delay
    setTimeout(() => {
        removeTypingIndicator();
        const response = getAIResponse(message);
        addBotMessage(response);
    }, 1000 + Math.random() * 1000);
}

// Add User Message
function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `
        <div class="message-icon">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <p>${escapeHtml(message)}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add Bot Message
function addBotMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `
        <div class="message-icon">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p>${formatBotResponse(message)}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Format Bot Response (convert newlines to paragraphs)
function formatBotResponse(response) {
    return response.split('\n').map(p => `<p>${p}</p>`).join('');
}

// Show Typing Indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    
    const indicator = document.createElement('div');
    indicator.className = 'message bot typing';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
        <div class="message-icon">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(indicator);
    scrollToBottom();
}

// Remove Typing Indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Scroll to Bottom
function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export for global access
window.getAIResponse = getAIResponse;
