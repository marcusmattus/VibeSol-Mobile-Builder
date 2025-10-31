// VibeSol Mobile Builder - Main JavaScript
// OK Computer Design System Implementation

class VibeSolBuilder {
    constructor() {
        this.currentTemplate = null;
        this.components = [];
        this.buildProgress = 0;
        this.isWalletConnected = false;
        this.matrixCanvas = null;
        
        this.init();
    }
    
    init() {
        this.initMatrixBackground();
        this.initScrollReveal();
        this.initTemplateSelection();
        this.initComponentLibrary();
        this.initCodeGeneration();
        this.initWalletConnection();
        this.initBuildSystem();
        this.initQRGeneration();
        this.initAnimations();
    }
    
    // Matrix Background Effect
    initMatrixBackground() {
        if (document.getElementById('matrix-canvas')) {
            this.matrixCanvas = new p5((p) => {
                let drops = [];
                let chars = [];
                
                p.setup = () => {
                    const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                    canvas.parent('matrix-canvas');
                    
                    // Initialize character set
                    const charSet = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
                    chars = charSet.split('');
                    
                    // Initialize drops
                    for (let i = 0; i < p.width / 20; i++) {
                        drops[i] = p.random(-500, 0);
                    }
                };
                
                p.draw = () => {
                    p.background(10, 11, 13, 25); // Dark space with trail effect
                    p.textFont('monospace');
                    p.textSize(16);
                    
                    // Draw falling characters
                    for (let i = 0; i < drops.length; i++) {
                        const x = i * 20;
                        const y = drops[i] * 20;
                        
                        // Random character
                        const char = chars[Math.floor(p.random(chars.length))];
                        
                        // Bright teal color with opacity
                        p.fill(20, 241, 149, p.random(100, 255));
                        p.text(char, x, y);
                        
                        // Reset drop when it reaches bottom
                        if (y > p.height && p.random() > 0.975) {
                            drops[i] = 0;
                        }
                        
                        drops[i]++;
                    }
                };
                
                p.windowResized = () => {
                    p.resizeCanvas(p.windowWidth, p.windowHeight);
                };
            });
        }
    }
    
    // Scroll Reveal Animation
    initScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add stagger animation for multiple elements
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 600,
                        delay: index * 100,
                        easing: 'easeOutQuad'
                    });
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Template Selection System
    initTemplateSelection() {
        const templateCards = document.querySelectorAll('.template-card');
        
        templateCards.forEach(card => {
            card.addEventListener('click', () => {
                const templateType = card.dataset.template;
                this.selectTemplate(templateType);
            });
        });
    }
    
    selectTemplate(templateType) {
        // Remove previous selection
        document.querySelectorAll('.template-card').forEach(card => {
            card.classList.remove('border-solana-green');
            card.classList.add('border-pixel-grid');
        });
        
        // Add selection to clicked card
        const selectedCard = document.querySelector(`[data-template="${templateType}"]`);
        selectedCard.classList.remove('border-pixel-grid');
        selectedCard.classList.add('border-solana-green');
        
        this.currentTemplate = templateType;
        this.updateBuildStatus();
        this.generatePreview();
        this.generateCode();
        
        // Animate selection
        anime({
            targets: selectedCard,
            scale: [1, 1.05, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
    
    // Component Library
    initComponentLibrary() {
        const componentItems = document.querySelectorAll('.component-item');
        
        componentItems.forEach(item => {
            item.addEventListener('click', () => {
                const componentType = item.dataset.component;
                this.addComponent(componentType);
            });
        });
    }
    
    addComponent(componentType) {
        if (!this.currentTemplate) {
            this.showNotification('Please select a template first', 'warning');
            return;
        }
        
        this.components.push(componentType);
        this.updateBuildStatus();
        this.generatePreview();
        this.generateCode();
        
        // Animate component addition
        const componentElement = document.querySelector(`[data-component="${componentType}"]`);
        anime({
            targets: componentElement,
            scale: [1, 0.9, 1],
            duration: 200,
            easing: 'easeOutQuad'
        });
        
        this.showNotification(`Added ${componentType} component`, 'success');
    }
    
    // Code Generation
    generateCode() {
        const codeOutput = document.getElementById('code-output');
        if (!codeOutput) return;
        
        let code = this.generateReactNativeCode();
        
        // Animate code typing
        codeOutput.innerHTML = '';
        const typed = new Typed('#code-output', {
            strings: [code],
            typeSpeed: 10,
            showCursor: true,
            cursorChar: '|',
            onComplete: () => {
                // Add syntax highlighting effect
                this.highlightCode();
            }
        });
    }
    
    generateReactNativeCode() {
        const templateCode = this.getTemplateCode(this.currentTemplate);
        const componentCode = this.components.map(comp => this.getComponentCode(comp)).join('\n');
        
        return `${templateCode}

// Added Components
${componentCode}

export default function App() {
  return (
    <View style={styles.container}>
      ${this.getMainComponent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0B0D',
    alignItems: 'center',
    justifyContent: 'center',
  },
});`;
    }
    
    getTemplateCode(template) {
        const templates = {
            meme: '// Meme Token App Template\nimport React from "react";\nimport { View, Text, StyleSheet } from "react-native";',
            defi: '// DeFi Wallet Template\nimport React, { useState } from "react";\nimport { View, Text, StyleSheet, TouchableOpacity } from "react-native";',
            nft: '// NFT Gallery Template\nimport React, { useState } from "react";\nimport { View, Text, StyleSheet, FlatList } from "react-native";',
            payments: '// Solana Pay Template\nimport React, { useState } from "react";\nimport { View, Text, StyleSheet, QRCode } from "react-native";'
        };
        
        return templates[template] || '// Default Template\nimport React from "react";\nimport { View, Text, StyleSheet } from "react-native";';
    }
    
    getComponentCode(component) {
        const components = {
            button: '<TouchableOpacity style={styles.button}>\n        <Text style={styles.buttonText}>Connect Wallet</Text>\n      </TouchableOpacity>',
            card: '<View style={styles.card}>\n        <Text style={styles.cardTitle}>Welcome to VibeSol</Text>\n        <Text style={styles.cardText}>Build amazing Solana apps</Text>\n      </View>',
            input: '<TextInput\n        style={styles.input}\n        placeholder="Enter amount"\n        placeholderTextColor="#666"\n      />',
            chart: '<View style={styles.chart}>\n        <Text style={styles.chartText}>Price Chart</Text>\n      </View>'
        };
        
        return components[component] || '';
    }
    
    getMainComponent() {
        if (this.components.length === 0) {
            return '<Text style={styles.title}>Welcome to VibeSol!</Text>';
        }
        
        return this.components.map(comp => {
            const componentMap = {
                button: '<VibeSolButton />',
                card: '<VibeSolCard />',
                input: '<VibeSolInput />',
                chart: '<VibeSolChart />'
            };
            return componentMap[comp] || '';
        }).join('\n      ');
    }
    
    highlightCode() {
        const codeOutput = document.getElementById('code-output');
        if (!codeOutput) return;
        
        // Simple syntax highlighting
        let html = codeOutput.innerHTML;
        html = html.replace(/\/\/.*$/gm, '<span style="color: #666;">$&</span>');
        html = html.replace(/\b(import|export|default|function|return|const|let|var)\b/g, '<span style="color: #00FF88;">$1</span>');
        html = html.replace(/\b(true|false|null|undefined)\b/g, '<span style="color: #9945FF;">$1</span>');
        
        codeOutput.innerHTML = html;
    }
    
    // Preview Generation
    generatePreview() {
        const previewContainer = document.getElementById('app-preview');
        if (!previewContainer) return;
        
        let previewHTML = '';
        
        if (!this.currentTemplate) {
            previewHTML = `
                <div class="text-center py-12">
                    <div class="w-16 h-16 bg-solana-green rounded-lg mx-auto mb-4 flex items-center justify-center">
                        <span class="text-2xl">🚀</span>
                    </div>
                    <h4 class="text-xl font-mono font-semibold mb-2">Select a Template</h4>
                    <p class="text-gray-400 text-sm">Choose a template to start building your Solana dApp</p>
                </div>
            `;
        } else {
            previewHTML = this.generateTemplatePreview();
        }
        
        // Animate preview update
        anime({
            targets: previewContainer,
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuad',
            complete: () => {
                previewContainer.innerHTML = previewHTML;
                anime({
                    targets: previewContainer,
                    opacity: [0, 1],
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            }
        });
    }
    
    generateTemplatePreview() {
        const template = this.currentTemplate;
        const components = this.components;
        
        let preview = `<div class="p-4">`;
        
        // Template-specific header
        switch (template) {
            case 'meme':
                preview += `
                    <div class="text-center mb-4">
                        <div class="w-12 h-12 bg-solana-green rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <span class="text-lg">🐸</span>
                        </div>
                        <h4 class="text-lg font-mono font-bold text-solana-green">MemeCoin</h4>
                        <p class="text-xs text-gray-400">$0.0012 (+24%)</p>
                    </div>
                `;
                break;
            case 'defi':
                preview += `
                    <div class="text-center mb-4">
                        <div class="w-12 h-12 bg-solana-purple rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <span class="text-lg">💰</span>
                        </div>
                        <h4 class="text-lg font-mono font-bold text-solana-purple">DeFi Wallet</h4>
                        <p class="text-xs text-gray-400">$1,234.56</p>
                    </div>
                `;
                break;
            case 'nft':
                preview += `
                    <div class="text-center mb-4">
                        <div class="w-12 h-12 bg-bright-teal rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <span class="text-lg">🎨</span>
                        </div>
                        <h4 class="text-lg font-mono font-bold text-bright-teal">NFT Gallery</h4>
                        <p class="text-xs text-gray-400">12 items</p>
                    </div>
                `;
                break;
            case 'payments':
                preview += `
                    <div class="text-center mb-4">
                        <div class="w-12 h-12 bg-terminal-green rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <span class="text-lg">💳</span>
                        </div>
                        <h4 class="text-lg font-mono font-bold text-terminal-green">Solana Pay</h4>
                        <p class="text-xs text-gray-400">Ready to accept</p>
                    </div>
                `;
                break;
        }
        
        // Add components
        components.forEach(component => {
            preview += this.generateComponentPreview(component);
        });
        
        preview += `</div>`;
        return preview;
    }
    
    generateComponentPreview(component) {
        switch (component) {
            case 'button':
                return `
                    <div class="mb-3">
                        <button class="w-full bg-solana-green text-black font-mono font-semibold py-2 px-4 rounded-lg">
                            Connect Wallet
                        </button>
                    </div>
                `;
            case 'card':
                return `
                    <div class="mb-3 bg-card-bg border border-pixel-grid rounded-lg p-3">
                        <h5 class="text-sm font-mono font-semibold text-white mb-1">Welcome to VibeSol</h5>
                        <p class="text-xs text-gray-400">Build amazing Solana apps</p>
                    </div>
                `;
            case 'input':
                return `
                    <div class="mb-3">
                        <input type="text" class="w-full bg-dark-space border border-pixel-grid rounded-lg px-3 py-2 text-white text-sm font-mono" placeholder="Enter amount" />
                    </div>
                `;
            case 'chart':
                return `
                    <div class="mb-3 bg-dark-space border border-pixel-grid rounded-lg p-3">
                        <div class="h-16 bg-gradient-to-r from-solana-green to-bright-teal rounded opacity-20"></div>
                        <p class="text-xs text-gray-400 text-center mt-1">Price Chart</p>
                    </div>
                `;
            default:
                return '';
        }
    }
    
    // Build System
    initBuildSystem() {
        this.updateBuildStatus();
    }
    
    updateBuildStatus() {
        const templateElement = document.getElementById('build-template');
        const componentsElement = document.getElementById('build-components');
        const timeElement = document.getElementById('build-time');
        const progressElement = document.getElementById('build-progress');
        
        if (templateElement) {
            templateElement.textContent = this.currentTemplate ? 
                this.currentTemplate.charAt(0).toUpperCase() + this.currentTemplate.slice(1) : 'None Selected';
        }
        
        if (componentsElement) {
            componentsElement.textContent = this.components.length;
        }
        
        if (timeElement) {
            const buildTime = this.calculateBuildTime();
            timeElement.textContent = `${buildTime} min`;
        }
        
        if (progressElement) {
            const progress = this.calculateProgress();
            progressElement.style.width = `${progress}%`;
        }
    }
    
    calculateBuildTime() {
        if (!this.currentTemplate) return 0;
        
        const baseTimes = {
            meme: 5,
            defi: 10,
            nft: 7,
            payments: 8
        };
        
        const baseTime = baseTimes[this.currentTemplate] || 5;
        const componentTime = this.components.length * 0.5;
        
        return Math.ceil(baseTime + componentTime);
    }
    
    calculateProgress() {
        if (!this.currentTemplate) return 0;
        
        let progress = 20; // Base progress for template selection
        progress += this.components.length * 15; // 15% per component
        progress = Math.min(progress, 100);
        
        return progress;
    }
    
    // Wallet Connection
    initWalletConnection() {
        const walletStatus = document.getElementById('wallet-status');
        if (walletStatus) {
            walletStatus.addEventListener('click', () => {
                this.toggleWalletConnection();
            });
        }
    }
    
    toggleWalletConnection() {
        this.isWalletConnected = !this.isWalletConnected;
        const walletStatus = document.getElementById('wallet-status');
        
        if (this.isWalletConnected) {
            walletStatus.textContent = 'Wallet Connected';
            walletStatus.classList.add('text-solana-green');
            walletStatus.classList.remove('text-gray-400');
        } else {
            walletStatus.textContent = 'Wallet Disconnected';
            walletStatus.classList.remove('text-solana-green');
            walletStatus.classList.add('text-gray-400');
        }
        
        // Animate status change
        anime({
            targets: walletStatus.parentElement,
            scale: [1, 1.1, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
    
    // QR Code Generation
    initQRGeneration() {
        const generateQRBtn = document.getElementById('generate-qr');
        const deployAppBtn = document.getElementById('deploy-app');
        
        if (generateQRBtn) {
            generateQRBtn.addEventListener('click', () => {
                this.generateQRCode();
            });
        }
        
        if (deployAppBtn) {
            deployAppBtn.addEventListener('click', () => {
                this.deployApp();
            });
        }
    }
    
    generateQRCode() {
        if (!this.currentTemplate) {
            this.showNotification('Please select a template first', 'warning');
            return;
        }
        
        // Show QR modal
        const modal = document.getElementById('qr-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            // Generate mock QR code
            this.createMockQRCode();
            
            // Animate modal
            anime({
                targets: modal.querySelector('.bg-card-bg'),
                scale: [0.8, 1],
                opacity: [0, 1],
                duration: 300,
                easing: 'easeOutQuad'
            });
        }
    }
    
    createMockQRCode() {
        const qrContainer = document.getElementById('qr-code');
        if (!qrContainer) return;
        
        // Create a simple QR code representation
        qrContainer.innerHTML = '';
        const canvas = document.createElement('canvas');
        canvas.width = 192;
        canvas.height = 192;
        const ctx = canvas.getContext('2d');
        
        // Fill with Solana green
        ctx.fillStyle = '#00FF88';
        
        // Create QR pattern
        for (let x = 0; x < 25; x++) {
            for (let y = 0; y < 25; y++) {
                if (Math.random() > 0.7) {
                    ctx.fillRect(x * 8, y * 8, 8, 8);
                }
            }
        }
        
        qrContainer.appendChild(canvas);
    }
    
    deployApp() {
        if (!this.currentTemplate) {
            this.showNotification('Please select a template first', 'warning');
            return;
        }
        
        this.showNotification('Deploying app to app stores...', 'info');
        
        // Simulate deployment process
        const deployBtn = document.getElementById('deploy-app');
        const originalText = deployBtn.textContent;
        
        deployBtn.textContent = 'Deploying...';
        deployBtn.disabled = true;
        
        setTimeout(() => {
            this.showNotification('App deployed successfully! Check your email for download links.', 'success');
            deployBtn.textContent = originalText;
            deployBtn.disabled = false;
        }, 3000);
    }
    
    // Animations
    initAnimations() {
        this.initTypewriterEffect();
        this.initHoverEffects();
        this.initButtonAnimations();
    }
    
    initTypewriterEffect() {
        const typewriterElements = document.querySelectorAll('.typewriter');
        
        typewriterElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            
            let i = 0;
            const typeInterval = setInterval(() => {
                element.textContent += text.charAt(i);
                i++;
                
                if (i >= text.length) {
                    clearInterval(typeInterval);
                    // Remove cursor after typing
                    setTimeout(() => {
                        element.style.borderRight = 'none';
                    }, 1000);
                }
            }, 50);
        });
    }
    
    initHoverEffects() {
        const hoverElements = document.querySelectorAll('.template-card, .component-item, .wallet-card');
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                anime({
                    targets: element,
                    translateY: -5,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            });
            
            element.addEventListener('mouseleave', () => {
                anime({
                    targets: element,
                    translateY: 0,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            });
        });
    }
    
    initButtonAnimations() {
        const buttons = document.querySelectorAll('.pixel-button');
        
        buttons.forEach(button => {
            button.addEventListener('mousedown', () => {
                anime({
                    targets: button,
                    translateY: 2,
                    duration: 100,
                    easing: 'easeOutQuad'
                });
            });
            
            button.addEventListener('mouseup', () => {
                anime({
                    targets: button,
                    translateY: 0,
                    duration: 100,
                    easing: 'easeOutQuad'
                });
            });
        });
    }
    
    // Utility Functions
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg font-mono text-sm transition-all duration-300`;
        
        // Set colors based on type
        const colors = {
            success: 'bg-solana-green text-black',
            warning: 'bg-orange-500 text-white',
            error: 'bg-red-500 text-white',
            info: 'bg-solana-purple text-white'
        };
        
        notification.className += ` ${colors[type] || colors.info}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            translateX: [100, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 100],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInQuad',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    }
    
    // Modal Controls
    closeQRModal() {
        const modal = document.getElementById('qr-modal');
        if (modal) {
            anime({
                targets: modal.querySelector('.bg-card-bg'),
                scale: [1, 0.8],
                opacity: [1, 0],
                duration: 200,
                easing: 'easeInQuad',
                complete: () => {
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');
                }
            });
        }
    }
}

// Initialize VibeSol Builder when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.vibeSolBuilder = new VibeSolBuilder();
});

// Global functions for HTML onclick events
function closeQRModal() {
    if (window.vibeSolBuilder) {
        window.vibeSolBuilder.closeQRModal();
    }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VibeSolBuilder;
}