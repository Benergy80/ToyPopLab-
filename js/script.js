// =============================================
// ToyPop Lab - Interactive JavaScript
// =============================================

console.log('🎨 ToyPop Lab JavaScript loading...');

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ DOM Content Loaded!');
    
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initModals();
    initLightbox();
    initQuiz();
    initSketchbook();
    initUploadForm();
    initContactForm();
    
    console.log('✅ All components initialized!');
});

// =============================================
// MOBILE MENU
// =============================================
function initMobileMenu() {
    console.log('📱 Initializing mobile menu...');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// =============================================
// SMOOTH SCROLL
// =============================================
function initSmoothScroll() {
    console.log('📜 Initializing smooth scroll...');
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// MODALS
// =============================================
function initModals() {
    console.log('🎭 Initializing modals...');
    
    const quizModal = document.getElementById('quizModal');
    const sketchbookModal = document.getElementById('sketchbookModal');
    const successModal = document.getElementById('successModal');
    
    const openQuizBtn = document.getElementById('openQuizBtn');
    const openSketchbookBtn = document.getElementById('openSketchbookBtn');
    
    const closeQuizBtn = document.getElementById('closeQuizModal');
    const closeSketchbookBtn = document.getElementById('closeSketchbookModal');
    const closeSuccessBtn = document.getElementById('closeSuccessModal');
    const closeSuccessBtn2 = document.getElementById('closeSuccessBtn');
    
    // Open quiz modal
    if (openQuizBtn) {
        console.log('✅ Quiz button found');
        openQuizBtn.addEventListener('click', () => {
            console.log('🎯 Opening quiz modal');
            if (quizModal) {
                quizModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    } else {
        console.warn('⚠️ Quiz button not found');
    }
    
    // Open sketchbook modal
    if (openSketchbookBtn) {
        console.log('✅ Sketchbook button found');
        openSketchbookBtn.addEventListener('click', () => {
            console.log('🎨 Opening sketchbook modal');
            if (sketchbookModal) {
                sketchbookModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    } else {
        console.warn('⚠️ Sketchbook button not found');
    }
    
    // Close quiz modal
    if (closeQuizBtn) {
        closeQuizBtn.addEventListener('click', () => {
            console.log('Closing quiz modal');
            quizModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close sketchbook modal
    if (closeSketchbookBtn) {
        closeSketchbookBtn.addEventListener('click', () => {
            console.log('Closing sketchbook modal');
            sketchbookModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close success modal
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    if (closeSuccessBtn2) {
        closeSuccessBtn2.addEventListener('click', () => {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close modals when clicking overlay
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            const modal = overlay.parentElement;
            if (modal && modal.classList.contains('modal')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Start drawing from quiz result
    const startDrawingFromQuiz = document.getElementById('startDrawingFromQuiz');
    if (startDrawingFromQuiz) {
        startDrawingFromQuiz.addEventListener('click', () => {
            console.log('Starting drawing from quiz');
            quizModal.classList.remove('active');
            sketchbookModal.classList.add('active');
        });
    }
}

// =============================================
// IMAGE LIGHTBOX
// =============================================
function initLightbox() {
    console.log('🖼️ Initializing lightbox...');
    
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const closeLightbox = document.getElementById('closeLightbox');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    const clickableImages = document.querySelectorAll('.clickable-image');
    
    console.log(`Found ${clickableImages.length} clickable images`);
    
    const images = [
        { src: 'images/Chewy1.jpg', caption: 'Upload - Take a photo and upload through our form' },
        { src: 'images/Chewy3.jpg', caption: 'Digital Sculpting - 2D drawing becomes 3D model' },
        { src: 'images/Chewy5.jpeg', caption: 'Segmentation - Every detail prepared for manufacturing' },
        { src: 'images/Chewy6.jpeg', caption: 'Manufacturing - Full-color 3D printing brings it to life' },
        { src: 'images/Chewy8.jpeg', caption: 'Quality Check & Ship - Inspected, packaged, delivered' }
    ];
    
    let currentIndex = 0;
    
    function showImage(index) {
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;
        
        currentIndex = index;
        lightboxImage.src = images[index].src;
        lightboxCaption.textContent = images[index].caption;
        lightboxCounter.textContent = `${index + 1} / ${images.length}`;
        
        console.log(`Showing image ${index + 1}/${images.length}`);
    }
    
    // Click on image to open lightbox
    clickableImages.forEach((imageDiv, index) => {
        imageDiv.addEventListener('click', () => {
            console.log(`Opening lightbox at image ${index + 1}`);
            showImage(index);
            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close lightbox
    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Previous image
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });
    }
    
    // Next image
    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'ArrowLeft') {
            showImage(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            showImage(currentIndex + 1);
        } else if (e.key === 'Escape') {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close on overlay click
    if (lightboxModal) {
        const overlay = lightboxModal.querySelector('.modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', () => {
                lightboxModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }
}

// =============================================
// QUIZ FUNCTIONALITY
// =============================================
function initQuiz() {
    console.log('🦄 Initializing quiz...');
    const questions = document.querySelectorAll('.quiz-question');
    const progressDots = document.querySelectorAll('.progress-dot');
    const quizQuestions = document.getElementById('quizQuestions');
    const quizResult = document.getElementById('quizResult');
    const quizProgress = document.getElementById('quizProgress');
    const restartBtn = document.getElementById('restartQuiz');
    
    if (!questions.length) {
        console.warn('⚠️ No quiz questions found');
        return;
    }
    
    console.log(`✅ Found ${questions.length} quiz questions`);
    
    let currentQuestion = 0;
    const answers = {};
    
    // Creature database
    const creatures = {
        unicorn: {
            emoji: '🦄',
            name: 'Unicorn',
            description: 'A magical horse with a spiraling horn and rainbow mane!',
            tips: [
                'Draw a horse body',
                'Add a magical horn on the forehead',
                'Give it a flowing, colorful mane and tail',
                'Add sparkles and stars around it!'
            ]
        },
        dragon: {
            emoji: '🐉',
            name: 'Dragon',
            description: 'A mighty fire-breathing creature with powerful wings!',
            tips: [
                'Draw a large reptile body with scales',
                'Add huge wings on the back',
                'Give it sharp teeth and claws',
                'Draw flames coming from its mouth!'
            ]
        },
        mermaid: {
            emoji: '🧜',
            name: 'Mermaid',
            description: 'A beautiful sea creature, half-human and half-fish!',
            tips: [
                'Draw the upper body as a person',
                'Add a fish tail instead of legs',
                'Give long, flowing hair',
                'Add seashells and ocean decorations!'
            ]
        },
        phoenix: {
            emoji: '🔥',
            name: 'Phoenix',
            description: 'A magnificent bird that rises from flames!',
            tips: [
                'Draw a bird with large wings',
                'Use reds, oranges, and golds',
                'Add flame patterns on feathers',
                'Make it look majestic and powerful!'
            ]
        },
        griffin: {
            emoji: '🦅',
            name: 'Griffin',
            description: 'A legendary creature with an eagle\'s head and lion\'s body!',
            tips: [
                'Draw a lion\'s body with four legs',
                'Add an eagle\'s head and beak',
                'Give it large eagle wings',
                'Add feathers and a fierce expression!'
            ]
        }
    };
    
    // Determine creature based on answers
    function determineCreature() {
        if (answers.color === 'pink' || answers.color === 'purple') return 'unicorn';
        if (answers.location === 'sea') return 'mermaid';
        if (answers.power === 'fly' && answers.brave === 'brave') return 'phoenix';
        if (answers.power === 'fly') return 'dragon';
        if (answers.brave === 'brave' && answers.activity === 'adventure') return 'griffin';
        return 'unicorn';
    }
    
    // Show question
    function showQuestion(index) {
        console.log(`📝 Showing question ${index + 1}`);
        questions.forEach((q, i) => {
            q.classList.toggle('active', i === index);
        });
        progressDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    // Handle answer selection
    questions.forEach((question, qIndex) => {
        const options = question.querySelectorAll('.quiz-option');
        console.log(`Question ${qIndex + 1} has ${options.length} options`);
        
        options.forEach(option => {
            option.addEventListener('click', () => {
                console.log(`✅ Option clicked: ${option.dataset.value}`);
                
                // Store answer
                const questionNum = parseInt(question.dataset.question);
                const answerKey = ['color', 'location', 'brave', 'activity', 'power'][questionNum - 1];
                answers[answerKey] = option.dataset.value;
                
                console.log('Current answers:', answers);
                
                // Move to next question or show result
                if (currentQuestion < questions.length - 1) {
                    currentQuestion++;
                    showQuestion(currentQuestion);
                } else {
                    // Show result
                    const creature = determineCreature();
                    const creatureData = creatures[creature];
                    
                    console.log(`🎉 Quiz complete! Creature: ${creature}`);
                    
                    document.getElementById('resultEmoji').textContent = creatureData.emoji;
                    document.getElementById('resultName').textContent = creatureData.name;
                    document.getElementById('resultDescription').textContent = creatureData.description;
                    
                    const tipsList = document.getElementById('resultTips');
                    tipsList.innerHTML = '';
                    creatureData.tips.forEach(tip => {
                        const li = document.createElement('li');
                        li.textContent = tip;
                        tipsList.appendChild(li);
                    });
                    
                    quizQuestions.classList.add('hidden');
                    quizProgress.classList.add('hidden');
                    quizResult.classList.remove('hidden');
                }
            });
        });
    });
    
    // Restart quiz
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            console.log('🔄 Restarting quiz');
            currentQuestion = 0;
            Object.keys(answers).forEach(key => delete answers[key]);
            showQuestion(0);
            quizQuestions.classList.remove('hidden');
            quizProgress.classList.remove('hidden');
            quizResult.classList.add('hidden');
        });
    }
}

// =============================================
// SKETCHBOOK / DRAWING CANVAS
// =============================================
function initSketchbook() {
    console.log('🎨 Initializing sketchbook...');
    const canvas = document.getElementById('drawingCanvas');
    if (!canvas) {
        console.error('❌ Canvas element not found!');
        return;
    }
    console.log('✅ Canvas found:', canvas);
    
    const ctx = canvas.getContext('2d');
    const overlay = document.getElementById('canvasInstructions');
    
    // Drawing state
    let isDrawing = false;
    let currentColor = '#000000';
    let brushSize = 5;
    let isEraser = false;
    let drawingHistory = [];
    let historyStep = -1;
    
    // Set canvas background to white
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
    
    // Brush size slider
    const brushSlider = document.getElementById('brushSize');
    const brushSizeValue = document.getElementById('brushSizeValue');
    
    if (brushSlider) {
        brushSlider.addEventListener('input', (e) => {
            brushSize = parseInt(e.target.value);
            brushSizeValue.textContent = brushSize + 'px';
        });
    }
    
    // Color buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentColor = this.dataset.color;
            isEraser = false;
            const eraserBtn = document.getElementById('eraserBtn');
            if (eraserBtn) eraserBtn.classList.remove('active');
        });
    });
    
    // Custom color picker
    const customColor = document.getElementById('customColor');
    if (customColor) {
        customColor.addEventListener('change', (e) => {
            currentColor = e.target.value;
            isEraser = false;
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            const eraserBtn = document.getElementById('eraserBtn');
            if (eraserBtn) eraserBtn.classList.remove('active');
        });
    }
    
    // Eraser
    const eraserBtn = document.getElementById('eraserBtn');
    if (eraserBtn) {
        eraserBtn.addEventListener('click', () => {
            isEraser = !isEraser;
            eraserBtn.classList.toggle('active');
            if (isEraser) {
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            }
        });
    }
    
    // Clear button
    const clearBtn = document.getElementById('clearBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear your drawing?')) {
                ctx.fillStyle = 'white';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                saveState();
            }
        });
    }
    
    // Undo button
    const undoBtn = document.getElementById('undoBtn');
    if (undoBtn) {
        undoBtn.addEventListener('click', () => {
            undo();
        });
    }
    
    // Save state for undo
    function saveState() {
        historyStep++;
        if (historyStep < drawingHistory.length) {
            drawingHistory.length = historyStep;
        }
        drawingHistory.push(canvas.toDataURL());
    }
    
    // Undo function
    function undo() {
        if (historyStep > 0) {
            historyStep--;
            const img = new Image();
            img.src = drawingHistory[historyStep];
            img.onload = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);
            };
        }
    }
    
    // Get coordinates relative to canvas
    function getCoordinates(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        let clientX, clientY;
        
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }
        
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }
    
    // Start drawing
    function startDrawing(e) {
        e.preventDefault();
        console.log('✏️ Start drawing');
        isDrawing = true;
        
        // Hide overlay on first interaction
        if (overlay) {
            overlay.classList.add('hidden');
        }
        
        const coords = getCoordinates(e);
        ctx.beginPath();
        ctx.moveTo(coords.x, coords.y);
    }
    
    // Draw
    function draw(e) {
        if (!isDrawing) return;
        e.preventDefault();
        
        const coords = getCoordinates(e);
        
        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        if (isEraser) {
            ctx.globalCompositeOperation = 'destination-out';
        } else {
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = currentColor;
        }
        
        ctx.lineTo(coords.x, coords.y);
        ctx.stroke();
    }
    
    // Stop drawing
    function stopDrawing(e) {
        if (isDrawing) {
            isDrawing = false;
            ctx.beginPath();
            saveState();
        }
    }
    
    // Mouse events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    
    // Touch events
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);
    canvas.addEventListener('touchcancel', stopDrawing);
    
    console.log('✅ Sketchbook events attached');
    
    // Download drawing
    const downloadBtn = document.getElementById('downloadDrawing');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.download = 'my-toypop-drawing.png';
            link.href = canvas.toDataURL();
            link.click();
        });
    }
    
    // Use drawing for toy
    const useDrawingBtn = document.getElementById('useDrawingBtn');
    if (useDrawingBtn) {
        useDrawingBtn.addEventListener('click', () => {
            const sketchbookModal = document.getElementById('sketchbookModal');
            sketchbookModal.classList.remove('active');
            document.body.style.overflow = '';
            
            const uploadSection = document.getElementById('upload');
            if (uploadSection) {
                uploadSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            canvas.toBlob((blob) => {
                const file = new File([blob], 'my-drawing.png', { type: 'image/png' });
                
                setTimeout(() => {
                    const fileInput = document.getElementById('fileInput');
                    if (fileInput) {
                        const dataTransfer = new DataTransfer();
                        dataTransfer.items.add(file);
                        fileInput.files = dataTransfer.files;
                        
                        const event = new Event('change', { bubbles: true });
                        fileInput.dispatchEvent(event);
                    }
                    showSuccessMessage('🎨 Your drawing has been added to the upload form!');
                }, 1000);
            });
        });
    }
}

// =============================================
// UPLOAD FORM
// =============================================
function initUploadForm() {
    console.log('📤 Initializing upload form...');
    const form = document.getElementById('uploadForm');
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const previewContainer = document.getElementById('previewContainer');
    const previewImage = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removeBtn');
    
    if (!form) {
        console.log('⚠️ Upload form not found');
        return;
    }
    
    let uploadedFile = null;
    
    // Drag and drop
    if (dropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                dropZone.classList.add('drag-over');
            }, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                dropZone.classList.remove('drag-over');
            }, false);
        });
        
        dropZone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleFiles(files);
        }, false);
        
        dropZone.addEventListener('click', () => {
            fileInput.click();
        });
    }
    
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            handleFiles(this.files);
        });
    }
    
    function handleFiles(files) {
        if (files.length === 0) return;
        
        const file = files[0];
        
        const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
        if (!validTypes.includes(file.type)) {
            alert('Please upload a PNG or JPG image.');
            return;
        }
        
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            alert('File size must be less than 10MB.');
            return;
        }
        
        uploadedFile = file;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            previewContainer.classList.remove('hidden');
            if (dropZone) dropZone.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }
    
    if (removeBtn) {
        removeBtn.addEventListener('click', () => {
            uploadedFile = null;
            previewImage.src = '';
            previewContainer.classList.add('hidden');
            if (dropZone) dropZone.classList.remove('hidden');
            if (fileInput) fileInput.value = '';
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!uploadedFile) {
                alert('Please upload a drawing first.');
                return;
            }

            const consentCheckbox = document.getElementById('consentCheckbox');
            if (consentCheckbox && !consentCheckbox.checked) {
                alert('Please confirm you are the parent or legal guardian and consent to our Privacy Policy before submitting.');
                return;
            }

            showSuccessMessage('Thank you! We\'ve received your order and will contact you soon.');
            
            form.reset();
            uploadedFile = null;
            previewImage.src = '';
            previewContainer.classList.add('hidden');
            if (dropZone) dropZone.classList.remove('hidden');
        });
    }
}

// =============================================
// CONTACT FORM
// =============================================
function initContactForm() {
    console.log('📧 Initializing contact form...');
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showSuccessMessage('Thank you! We\'ll get back to you within 24 hours.');
        form.reset();
    });
}

// =============================================
// HELPER FUNCTIONS
// =============================================
function showSuccessMessage(message) {
    const modal = document.getElementById('successModal');
    const messageEl = document.getElementById('modalMessage');
    
    if (modal && messageEl) {
        messageEl.textContent = message;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        alert(message);
    }
}

console.log('✅ ToyPop Lab JavaScript loaded successfully!');
