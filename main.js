// Model data
const modelsData = {
    'resnet50': {
        name: 'ResNet-50',
        category: 'cv',
        type: 'Image Classification',
        description: 'Deep residual network with 50 layers, excellent for image classification and feature extraction tasks.',
        parameters: '25.6M',
        accuracy: '76.1%',
        modelSize: '98MB',
        performance: 76,
        architecture: 'Convolutional Neural Network',
        trainingData: 'ImageNet-1K (1.2M images)',
        useCases: ['Image Classification', 'Feature Extraction', 'Transfer Learning', 'Object Detection Backbone'],
        advantages: ['Excellent accuracy', 'Well-established', 'Good for transfer learning', 'Balanced performance'],
        disadvantages: ['Large model size', 'Slower inference', 'Memory intensive'],
        year: 2015,
        paper: 'Deep Residual Learning for Image Recognition',
        github: 'pytorch/vision'
    },
    'yolov8': {
        name: 'YOLOv8',
        category: 'cv',
        type: 'Object Detection',
        description: 'Real-time object detection model known for its speed and accuracy in various detection scenarios.',
        parameters: '11.1M',
        accuracy: '53.9% mAP@0.5',
        modelSize: '22MB',
        performance: 85,
        architecture: 'One-stage Detector',
        trainingData: 'COCO (330K images)',
        useCases: ['Real-time Object Detection', 'Autonomous Vehicles', 'Surveillance', 'Robotics'],
        advantages: ['Real-time performance', 'High accuracy', 'Efficient', 'Easy to deploy'],
        disadvantages: ['Limited to detection', 'Less accurate than two-stage detectors'],
        year: 2023,
        paper: 'YOLOv8: A State-of-the-Art Real-Time Object Detector',
        github: 'ultralytics/ultralytics'
    },
    'vit': {
        name: 'Vision Transformer (ViT)',
        category: 'cv',
        type: 'Vision Transformer',
        description: 'Transformer architecture adapted for computer vision tasks, achieving state-of-the-art results.',
        parameters: '86.6M',
        accuracy: '81.8%',
        modelSize: '330MB',
        performance: 82,
        architecture: 'Transformer',
        trainingData: 'ImageNet-21K (14M images)',
        useCases: ['Image Classification', 'Medical Imaging', 'Fine-grained Recognition', 'Large-scale Vision'],
        advantages: ['State-of-the-art accuracy', 'Scalable architecture', 'Good for large datasets'],
        disadvantages: ['Requires large datasets', 'High computational cost', 'Less sample efficient'],
        year: 2020,
        paper: 'An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale',
        github: 'google-research/vision_transformer'
    },
    'bert': {
        name: 'BERT-Base',
        category: 'nlp',
        type: 'Language Model',
        description: 'Bidirectional transformer model for natural language understanding and text classification tasks.',
        parameters: '110M',
        accuracy: '79.6% GLUE',
        modelSize: '440MB',
        performance: 78,
        architecture: 'Transformer Encoder',
        trainingData: 'BooksCorpus + Wikipedia (3.3B words)',
        useCases: ['Text Classification', 'Question Answering', 'Named Entity Recognition', 'Sentiment Analysis'],
        advantages: ['Bidirectional context', 'Strong understanding', 'Versatile', 'Well-documented'],
        disadvantages: ['Large model size', 'Slow inference', 'Not for generation'],
        year: 2018,
        paper: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
        github: 'google-research/bert'
    },
    'gpt35': {
        name: 'GPT-3.5',
        category: 'nlp',
        type: 'Text Generation',
        description: 'Large language model capable of generating human-like text and performing various NLP tasks.',
        parameters: '175B',
        accuracy: '70.0% MMLU',
        modelSize: '700GB',
        performance: 88,
        architecture: 'Transformer Decoder',
        trainingData: 'Internet text, books, articles (570GB)',
        useCases: ['Text Generation', 'Chatbots', 'Code Generation', 'Creative Writing', 'Question Answering'],
        advantages: ['Powerful generation', 'Few-shot learning', 'Versatile', 'Human-like text'],
        disadvantages: ['Very large size', 'Expensive to run', 'Potential bias', 'Hallucination risk'],
        year: 2022,
        paper: 'Language Models are Few-Shot Learners',
        github: 'openai/gpt-3'
    },
    't5': {
        name: 'T5-Base',
        category: 'nlp',
        type: 'Multilingual',
        description: 'Text-to-text transfer transformer for various NLP tasks including translation and summarization.',
        parameters: '220M',
        accuracy: '83.4% GLUE',
        modelSize: '850MB',
        performance: 81,
        architecture: 'Transformer Encoder-Decoder',
        trainingData: 'C4 (750GB) + multilingual data',
        useCases: ['Text Summarization', 'Translation', 'Question Answering', 'Text Classification'],
        advantages: ['Unified framework', 'Strong performance', 'Multilingual', 'Versatile'],
        disadvantages: ['Large size', 'Complex architecture', 'Resource intensive'],
        year: 2019,
        paper: 'Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer',
        github: 'google-research/text-to-text-transfer-transformer'
    },
    'whisper': {
        name: 'Whisper-Base',
        category: 'audio',
        type: 'Speech Recognition',
        description: 'Automatic speech recognition model trained on diverse audio data for robust transcription.',
        parameters: '74M',
        accuracy: '5.8% WER (LibriSpeech)',
        modelSize: '300MB',
        performance: 84,
        architecture: 'Transformer Encoder-Decoder',
        trainingData: '680K hours multilingual audio',
        useCases: ['Speech Recognition', 'Audio Transcription', 'Multilingual ASR', 'Audio Analysis'],
        advantages: ['Robust to accents', 'Multilingual', 'Noise robust', 'Zero-shot capabilities'],
        disadvantages: ['Large model size', 'Slower inference', 'Requires GPU'],
        year: 2022,
        paper: 'Robust Speech Recognition via Large-Scale Weak Supervision',
        github: 'openai/whisper'
    },
    'wav2vec': {
        name: 'wav2vec 2.0',
        category: 'audio',
        type: 'Audio Classification',
        description: 'Self-supervised learning model for speech representation and audio processing tasks.',
        parameters: '95M',
        accuracy: '3.4% WER (LibriSpeech)',
        modelSize: '380MB',
        performance: 87,
        architecture: 'Convolutional + Transformer',
        trainingData: 'LibriLight (60K hours unlabeled speech)',
        useCases: ['Speech Recognition', 'Speaker Recognition', 'Audio Classification', 'Voice Biometrics'],
        advantages: ['Self-supervised', 'Efficient training', 'State-of-the-art accuracy', 'Robust'],
        disadvantages: ['Complex training', 'Large model', 'Resource intensive'],
        year: 2020,
        paper: 'wav2vec 2.0: A Framework for Self-Supervised Learning of Speech Representations',
        github: 'pytorch/fairseq'
    }
};

// Comparison array
let comparisonList = [];

// Animation functions
function initAnimations() {
    // Hero animations
    anime.timeline({
        easing: 'easeOutExpo',
        duration: 1000
    })
    .add({
        targets: '#hero-title',
        opacity: [0, 1],
        translateY: [50, 0],
        delay: 500
    })
    .add({
        targets: '#hero-subtitle',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 200
    }, '-=800')
    .add({
        targets: '#hero-buttons',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: 100
    }, '-=600');

    // Model cards animation
    const modelCards = document.querySelectorAll('.model-card');
    modelCards.forEach((card, index) => {
        anime({
            targets: card,
            opacity: [0, 1],
            translateY: [50, 0],
            delay: index * 100 + 300,
            duration: 800,
            easing: 'easeOutExpo'
        });
    });

    // Performance bars animation
    setTimeout(() => {
        const performanceBars = document.querySelectorAll('.performance-bar');
        performanceBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            anime({
                targets: bar,
                width: width,
                duration: 1500,
                delay: Math.random() * 500,
                easing: 'easeOutExpo'
            });
        });
    }, 1000);
}

// Filter models by category
function filterModels(category) {
    const cards = document.querySelectorAll('.model-card');
    const buttons = document.querySelectorAll('.category-btn');
    
    // Update button states
    buttons.forEach(btn => {
        btn.classList.remove('active', 'bg-blue-600', 'text-white');
        btn.classList.add('bg-slate-100', 'text-slate-600');
    });
    
    event.target.classList.remove('bg-slate-100', 'text-slate-600');
    event.target.classList.add('active', 'bg-blue-600', 'text-white');
    
    // Filter cards
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            anime({
                targets: card,
                opacity: [0, 1],
                scale: [0.9, 1],
                duration: 500,
                easing: 'easeOutExpo'
            });
        } else {
            anime({
                targets: card,
                opacity: [1, 0],
                scale: [1, 0.9],
                duration: 300,
                easing: 'easeInExpo',
                complete: () => {
                    card.style.display = 'none';
                }
            });
        }
    });
}

// Scroll to models section
function scrollToModels() {
    document.getElementById('models-section').scrollIntoView({
        behavior: 'smooth'
    });
}

// Show model details modal
function showModelDetails(modelId) {
    const model = modelsData[modelId];
    if (!model) return;
    
    const modal = document.getElementById('model-modal');
    const title = document.getElementById('modal-title');
    const content = document.getElementById('modal-content');
    
    title.textContent = model.name;
    
    content.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h4 class="text-lg font-semibold text-slate-800 mb-3">Overview</h4>
                <p class="text-slate-600 mb-6">${model.description}</p>
                
                <h4 class="text-lg font-semibold text-slate-800 mb-3">Key Metrics</h4>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="text-slate-500">Parameters</span>
                        <span class="font-medium">${model.parameters}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-slate-500">Accuracy</span>
                        <span class="font-medium">${model.accuracy}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-slate-500">Model Size</span>
                        <span class="font-medium">${model.modelSize}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-slate-500">Architecture</span>
                        <span class="font-medium">${model.architecture}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-slate-500">Training Data</span>
                        <span class="font-medium">${model.trainingData}</span>
                    </div>
                </div>
            </div>
            
            <div>
                <h4 class="text-lg font-semibold text-slate-800 mb-3">Use Cases</h4>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${model.useCases.map(useCase => 
                        `<span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">${useCase}</span>`
                    ).join('')}
                </div>
                
                <h4 class="text-lg font-semibold text-slate-800 mb-3">Advantages</h4>
                <ul class="list-disc list-inside text-slate-600 mb-6">
                    ${model.advantages.map(adv => `<li class="mb-1">${adv}</li>`).join('')}
                </ul>
                
                <h4 class="text-lg font-semibold text-slate-800 mb-3">Considerations</h4>
                <ul class="list-disc list-inside text-slate-600 mb-6">
                    ${model.disadvantages.map(dis => `<li class="mb-1">${dis}</li>`).join('')}
                </ul>
                
                <div class="flex space-x-4">
                    <a href="https://github.com/${model.github}" target="_blank" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        GitHub
                    </a>
                    <button onclick="addToComparison('${modelId}')" class="border border-slate-300 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                        Add to Comparison
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    
    // Animate modal
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [0.9, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutExpo'
    });
}

// Close modal
function closeModal() {
    const modal = document.getElementById('model-modal');
    
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [1, 0.9],
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInExpo',
        complete: () => {
            modal.classList.add('hidden');
        }
    });
}

// Add model to comparison
function addToComparison(modelId) {
    if (comparisonList.includes(modelId)) {
        showNotification('Model already in comparison', 'warning');
        return;
    }
    
    if (comparisonList.length >= 3) {
        showNotification('Maximum 3 models can be compared', 'warning');
        return;
    }
    
    comparisonList.push(modelId);
    updateComparisonSection();
    showNotification(`${modelsData[modelId].name} added to comparison`, 'success');
}

// Remove model from comparison
function removeFromComparison(modelId) {
    const index = comparisonList.indexOf(modelId);
    if (index > -1) {
        comparisonList.splice(index, 1);
        updateComparisonSection();
        showNotification(`${modelsData[modelId].name} removed from comparison`, 'info');
    }
}

// Update comparison section
function updateComparisonSection() {
    const section = document.getElementById('comparison-section');
    const table = document.getElementById('comparison-table');
    
    if (comparisonList.length === 0) {
        section.style.display = 'none';
        return;
    }
    
    section.style.display = 'block';
    
    const models = comparisonList.map(id => modelsData[id]);
    
    table.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full">
                <thead class="bg-slate-50">
                    <tr>
                        <th class="px-6 py-4 text-left text-sm font-semibold text-slate-800">Model</th>
                        ${models.map(model => `<th class="px-6 py-4 text-center text-sm font-semibold text-slate-800">${model.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                    <tr>
                        <td class="px-6 py-4 text-sm text-slate-600">Type</td>
                        ${models.map(model => `<td class="px-6 py-4 text-center text-sm text-slate-800">${model.type}</td>`).join('')}
                    </tr>
                    <tr class="bg-slate-50">
                        <td class="px-6 py-4 text-sm text-slate-600">Parameters</td>
                        ${models.map(model => `<td class="px-6 py-4 text-center text-sm text-slate-800">${model.parameters}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="px-6 py-4 text-sm text-slate-600">Accuracy</td>
                        ${models.map(model => `<td class="px-6 py-4 text-center text-sm text-slate-800">${model.accuracy}</td>`).join('')}
                    </tr>
                    <tr class="bg-slate-50">
                        <td class="px-6 py-4 text-sm text-slate-600">Model Size</td>
                        ${models.map(model => `<td class="px-6 py-4 text-center text-sm text-slate-800">${model.modelSize}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="px-6 py-4 text-sm text-slate-600">Architecture</td>
                        ${models.map(model => `<td class="px-6 py-4 text-center text-sm text-slate-800">${model.architecture}</td>`).join('')}
                    </tr>
                    <tr class="bg-slate-50">
                        <td class="px-6 py-4 text-sm text-slate-600">Performance Score</td>
                        ${models.map(model => `
                            <td class="px-6 py-4 text-center">
                                <div class="flex items-center justify-center">
                                    <div class="w-16 bg-slate-200 rounded-full h-2 mr-2">
                                        <div class="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full" style="width: ${model.performance}%"></div>
                                    </div>
                                    <span class="text-sm font-medium">${model.performance}%</span>
                                </div>
                            </td>
                        `).join('')}
                    </tr>
                    <tr>
                        <td class="px-6 py-4 text-sm text-slate-600">Actions</td>
                        ${models.map((model, index) => `
                            <td class="px-6 py-4 text-center">
                                <button onclick="removeFromComparison('${comparisonList[index]}')" class="text-red-600 hover:text-red-700 text-sm font-medium">
                                    Remove
                                </button>
                            </td>
                        `).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    
    // Animate comparison section
    anime({
        targets: section,
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 500,
        easing: 'easeOutExpo'
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 z-50 px-6 py-3 rounded-lg shadow-lg text-white font-medium ${
        type === 'success' ? 'bg-green-500' :
        type === 'warning' ? 'bg-yellow-500' :
        type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutExpo'
    });
    
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInExpo',
            complete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}

// Smooth scroll for navigation
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    
    // Add scroll reveal animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutExpo'
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all model cards
    document.querySelectorAll('.model-card').forEach(card => {
        observer.observe(card);
    });
});

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('model-modal');
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Export functions for global access
window.filterModels = filterModels;
window.scrollToModels = scrollToModels;
window.showModelDetails = showModelDetails;
window.closeModal = closeModal;
window.addToComparison = addToComparison;
window.removeFromComparison = removeFromComparison;