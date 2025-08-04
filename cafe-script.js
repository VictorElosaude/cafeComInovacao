document.addEventListener('DOMContentLoaded', function () {
    // Animação de entrada suave
    const elements = document.querySelectorAll('.cafe-title, .cafe-subtitle, .cafe-description, .cafe-features, .back-button');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // Controle do vídeo com efeito ir e voltar contínuo
    const video = document.querySelector('.cafe-video');
    let animationFrameId = null;

    function controlVideoSeamless() {
        if (!video) return;

        video.play().catch(e => {
            console.log('Autoplay foi bloqueado:', e);
        });

        function updateVideo() {
            const progress = video.currentTime / video.duration;
            if (progress >= 0.9) { // Para em 90% da duração
                video.pause();
                rewindToStart();
            } else {
                animationFrameId = requestAnimationFrame(updateVideo);
            }
        }

        function rewindToStart() {
            if (video.currentTime > 0) {
                video.currentTime -= 0.02; // Passo pequeno para suavizar a volta
                animationFrameId = requestAnimationFrame(rewindToStart);
            } else {
                video.currentTime = 0; // Garante que volte exatamente ao início
                video.play(); // Reinicia a reprodução
                animationFrameId = requestAnimationFrame(updateVideo);
            }
        }

        animationFrameId = requestAnimationFrame(updateVideo);
    }

    // Inicia o controle do vídeo
    if (video) {
        controlVideoSeamless();
    }

    // Efeitos de hover no vídeo
    if (video) {
        video.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.1)';
        });

        video.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1)';
        });
    }

    // Controle de grãos flutuantes com limite máximo
    let beanCount = 0;
    const maxBeans = 10; // Limite de grãos simultâneos
    function createFloatingBean() {
        if (beanCount < maxBeans) {
            const bean = document.createElement('div');
            bean.className = 'coffee-bean floating-bean';
            bean.style.cssText = `
                position: fixed;
                width: ${8 + Math.random() * 8}px;
                height: ${6 + Math.random() * 6}px;
                background: #8B4513;
                border-radius: 50%;
                opacity: ${0.3 + Math.random() * 0.4};
                left: ${Math.random() * 100}vw;
                top: 100vh;
                pointer-events: none;
                z-index: 1;
                animation: floatUp ${8 + Math.random() * 4}s linear forwards;
            `;
            
            document.body.appendChild(bean);
            beanCount++;

            setTimeout(() => {
                if (bean.parentNode) {
                    bean.parentNode.removeChild(bean);
                    beanCount--;
                }
            }, 12000);
        }
    }

    setInterval(createFloatingBean, 3000);

    // Animação de parallax suave
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const beans = document.querySelectorAll('.coffee-bean');
        
        beans.forEach((bean, index) => {
            const speed = 0.5 + (index * 0.1);
            bean.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });

    // Efeito de hover nos feature items
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
            this.querySelector('.feature-icon').style.transform = 'rotate(360deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.querySelector('.feature-icon').style.transform = 'rotate(0deg)';
        });
    });

    // Animação do botão de voltar
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        backButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }

    // Efeito de partículas de café no clique
    document.addEventListener('click', function(e) {
        createCoffeeParticles(e.clientX, e.clientY);
    });

    function createCoffeeParticles(x, y) {
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: #8B4513;
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                z-index: 1000;
                animation: particleExplosion 0.8s ease-out forwards;
            `;
            
            const angle = (i / 6) * Math.PI * 2;
            const distance = 30 + Math.random() * 20;
            const endX = x + Math.cos(angle) * distance;
            const endY = y + Math.sin(angle) * distance;
            
            particle.style.setProperty('--endX', endX + 'px');
            particle.style.setProperty('--endY', endY + 'px');
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 800);
        }
    }

    // Adicionar CSS para animações dinâmicas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.6;
            }
            90% {
                opacity: 0.6;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes particleExplosion {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(calc(var(--endX) - ${window.innerWidth/2}px), calc(var(--endY) - ${window.innerHeight/2}px)) scale(0);
                opacity: 0;
            }
        }
        
        .feature-icon {
            transition: transform 0.3s ease;
        }
        
        .floating-bean::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 2px;
            height: 60%;
            background: #5D4037;
            border-radius: 1px;
        }
    `;
    document.head.appendChild(style);

    // Animação de entrada da página
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});