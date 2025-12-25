class SpeakingMentor {
    constructor() {
        this.videoFile = null;
        this.transcript = '';
        this.analysisResults = {};
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const videoInput = document.getElementById('videoInput');
        const uploadArea = document.getElementById('uploadArea');
        const analyzeBtn = document.getElementById('analyzeBtn');

        // File input change
        videoInput.addEventListener('change', (e) => this.handleFileSelect(e.target.files[0]));

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('video/')) {
                this.handleFileSelect(file);
            }
        });

        // Analyze button
        analyzeBtn.addEventListener('click', () => this.startAnalysis());
    }

    handleFileSelect(file) {
        if (!file || !file.type.startsWith('video/')) {
            alert('Please select a valid video file.');
            return;
        }

        if (file.size > 100 * 1024 * 1024) { // 100MB limit
            alert('File size must be less than 100MB.');
            return;
        }

        this.videoFile = file;
        this.showVideoPreview(file);
    }

    showVideoPreview(file) {
        const videoPreview = document.getElementById('videoPreview');
        const uploadSection = document.getElementById('uploadSection');
        const analysisSection = document.getElementById('analysisSection');

        videoPreview.src = URL.createObjectURL(file);
        uploadSection.style.display = 'none';
        analysisSection.style.display = 'block';
    }

    async startAnalysis() {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        const analyzeBtn = document.getElementById('analyzeBtn');

        analyzeBtn.disabled = true;
        analyzeBtn.textContent = 'Analyzing...';

        try {
            // Step 1: Extract audio and generate transcript
            progressText.textContent = 'Extracting audio from video...';
            progressFill.style.width = '20%';
            
            await this.extractAudioAndTranscript();
            
            // Step 2: Analyze speech patterns
            progressText.textContent = 'Analyzing speech patterns...';
            progressFill.style.width = '60%';
            
            await this.analyzeSpeechPatterns();
            
            // Step 3: Generate feedback
            progressText.textContent = 'Generating feedback...';
            progressFill.style.width = '90%';
            
            await this.generateFeedback();
            
            // Complete
            progressText.textContent = 'Analysis complete!';
            progressFill.style.width = '100%';
            
            setTimeout(() => this.showResults(), 500);
            
        } catch (error) {
            console.error('Analysis failed:', error);
            alert('Analysis failed. Please try again.');
            analyzeBtn.disabled = false;
            analyzeBtn.textContent = 'Start Analysis';
        }
    }

    async extractAudioAndTranscript() {
        return new Promise((resolve) => {
            const video = document.getElementById('videoPreview');
            
            // Simulate transcript generation (in real app, you'd use speech-to-text API)
            setTimeout(() => {
                this.transcript = this.generateSampleTranscript();
                resolve();
            }, 1000);
        });
    }

    generateSampleTranscript() {
        // Sample transcript for demonstration
        return `Hello everyone, and welcome to today's presentation. Um, I'm really excited to share with you, uh, some insights about our project. So, let me start by, you know, giving you an overview of what we've accomplished. 

The main goal of our initiative was to, um, improve efficiency and, uh, reduce costs. We've been working on this for several months now, and I think, you know, the results speak for themselves.

First, let me show you the data. As you can see here, um, we've achieved a 25% improvement in productivity. This is, uh, really significant because it means we can deliver more value to our customers.

In conclusion, I believe this project has been a great success, and, um, I'm confident that we can continue to build on these achievements. Thank you for your attention, and I'm happy to take any questions.`;
    }

    async analyzeSpeechPatterns() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const words = this.transcript.split(' ');
                const fillerWords = ['um', 'uh', 'you know', 'like', 'so'];
                
                // Count filler words
                let fillerCount = 0;
                words.forEach(word => {
                    const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
                    if (fillerWords.includes(cleanWord)) {
                        fillerCount++;
                    }
                });

                // Calculate speech metrics
                const totalWords = words.length;
                const estimatedDuration = 120; // seconds (2 minutes)
                const wordsPerMinute = Math.round((totalWords / estimatedDuration) * 60);
                const fillerPercentage = Math.round((fillerCount / totalWords) * 100);

                this.analysisResults = {
                    totalWords,
                    wordsPerMinute,
                    fillerCount,
                    fillerPercentage,
                    estimatedDuration
                };

                resolve();
            }, 1500);
        });
    }

    async generateFeedback() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const { wordsPerMinute, fillerPercentage } = this.analysisResults;
                
                // Generate overall score (0-100)
                let score = 85;
                if (wordsPerMinute < 120 || wordsPerMinute > 180) score -= 10;
                if (fillerPercentage > 5) score -= 15;
                if (fillerPercentage > 10) score -= 10;
                
                this.analysisResults.overallScore = Math.max(score, 0);
                
                // Generate specific feedback
                this.analysisResults.feedback = {
                    pace: this.generatePaceFeedback(wordsPerMinute),
                    clarity: this.generateClarityFeedback(),
                    fillers: this.generateFillerFeedback(fillerPercentage)
                };
                
                // Generate improvements
                this.analysisResults.improvements = this.generateImprovements();
                
                resolve();
            }, 1000);
        });
    }

    generatePaceFeedback(wpm) {
        if (wpm < 120) {
            return "Your speaking pace is quite slow. Try to speak a bit faster to maintain audience engagement.";
        } else if (wpm > 180) {
            return "You're speaking quite fast. Consider slowing down to ensure clarity and comprehension.";
        } else {
            return "Your speaking pace is excellent - clear and easy to follow.";
        }
    }

    generateClarityFeedback() {
        return "Your speech clarity is good. Continue to articulate clearly and project your voice.";
    }

    generateFillerFeedback(percentage) {
        if (percentage > 10) {
            return `High usage of filler words (${percentage}%). Practice pausing instead of using fillers.`;
        } else if (percentage > 5) {
            return `Moderate use of filler words (${percentage}%). Try to reduce them for more polished delivery.`;
        } else {
            return `Excellent control of filler words (${percentage}%). Your speech flows naturally.`;
        }
    }

    generateImprovements() {
        const improvements = [];
        const { wordsPerMinute, fillerPercentage } = this.analysisResults;
        
        if (fillerPercentage > 5) {
            improvements.push("Practice speaking with intentional pauses instead of filler words");
            improvements.push("Record yourself regularly to become aware of filler word usage");
        }
        
        if (wordsPerMinute < 120) {
            improvements.push("Work on increasing your speaking pace to maintain audience interest");
        } else if (wordsPerMinute > 180) {
            improvements.push("Practice slowing down your delivery for better comprehension");
        }
        
        improvements.push("Use more varied intonation to keep your audience engaged");
        improvements.push("Practice your content more to reduce hesitation and improve flow");
        improvements.push("Work on confident body language and eye contact");
        
        return improvements;
    }

    showResults() {
        const analysisSection = document.getElementById('analysisSection');
        const resultsSection = document.getElementById('resultsSection');
        
        // Hide analysis, show results
        analysisSection.style.display = 'none';
        resultsSection.style.display = 'block';
        
        // Populate results
        document.getElementById('overallScore').textContent = this.analysisResults.overallScore;
        document.getElementById('transcriptContent').innerHTML = `<p>${this.transcript.replace(/\n/g, '</p><p>')}</p>`;
        
        // Populate feedback
        document.getElementById('paceAnalysis').textContent = this.analysisResults.feedback.pace;
        document.getElementById('clarityAnalysis').textContent = this.analysisResults.feedback.clarity;
        document.getElementById('fillerAnalysis').textContent = this.analysisResults.feedback.fillers;
        
        // Populate improvements
        const improvementsList = document.getElementById('improvementsList');
        improvementsList.innerHTML = '';
        this.analysisResults.improvements.forEach(improvement => {
            const li = document.createElement('li');
            li.textContent = improvement;
            improvementsList.appendChild(li);
        });
    }
}

// Global functions
function resetAnalysis() {
    document.getElementById('uploadSection').style.display = 'block';
    document.getElementById('analysisSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('videoInput').value = '';
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('analyzeBtn').disabled = false;
    document.getElementById('analyzeBtn').textContent = 'Start Analysis';
}

function downloadReport() {
    const results = mentor.analysisResults;
    const transcript = mentor.transcript;
    
    const reportContent = `
SPEAKING MENTOR - ANALYSIS REPORT
================================

Overall Score: ${results.overallScore}/100

TRANSCRIPT:
${transcript}

ANALYSIS:
- Speaking Pace: ${results.feedback.pace}
- Clarity: ${results.feedback.clarity}
- Filler Words: ${results.feedback.fillers}

IMPROVEMENTS:
${results.improvements.map(imp => `• ${imp}`).join('\n')}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();
    
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'speaking-analysis-report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Initialize the application
const mentor = new SpeakingMentor();