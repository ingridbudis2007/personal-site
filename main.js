document.addEventListener('DOMContentLoaded', function() {
    
    initTypewriter();
    initCounters();
    initSkillBars();
    initSkillsChart();
    initScrollAnimations();
    initParticleBackground();
    initMobileMenu();
    
    function initTypewriter() {
        if (document.getElementById('typed-name')) {
            new Typed('#typed-name', {
                strings: ['Ingrid Budiș'],
                typeSpeed: 100,
                startDelay: 500,
                showCursor: true,
                cursorChar: '|',
                onComplete: function() {
                    setTimeout(() => {
                        const typedElement = document.querySelector('#typed-name');
                        if (typedElement) {
                            typedElement.classList.add('color-cycling');
                        }
                    }, 1000);
                }
            });
        }
    }
    
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    
                    anime({
                        targets: counter,
                        innerHTML: [0, target],
                        duration: 2000,
                        delay: 500,
                        easing: 'easeOutCubic',
                        round: 1,
                        update: function(anim) {
                            counter.innerHTML = Math.round(anim.animatables[0].target.innerHTML);
                        }
                    });
                    
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    function initSkillBars() {
        const skillBars = document.querySelectorAll('.skill-bar');
        
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.getAttribute('data-width');
                    
                    anime({
                        targets: bar,
                        width: width,
                        duration: 1500,
                        delay: 300,
                        easing: 'easeOutCubic'
                    });
                    
                    skillObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });
        
        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
    }
    
    function initSkillsChart() {
        const chartElement = document.getElementById('skills-chart');
        if (!chartElement) return;
        
        const chart = echarts.init(chartElement);
        
        const option = {
            radar: {
                indicator: [
                    { name: 'HTML/CSS', max: 100 },
                    { name: 'JavaScript', max: 100 },
                    { name: 'Web Development', max: 100 },
                    { name: 'Graphic Design', max: 100 },
                    { name: 'Digital Tools', max: 100 },
                    { name: 'Problem Solving', max: 100 }
                ],
                radius: '70%',
                splitNumber: 4,
                axisLine: {
                    lineStyle: {
                        color: '#2C5F5D',
                        width: 2
                    }
                },
                splitLine: {
                    lineStyle: {
                        color: '#E07A5F',
                        width: 1,
                        opacity: 0.3
                    }
                },
                splitArea: {
                    show: true,
                    areaStyle: {
                        color: ['rgba(44, 95, 93, 0.1)', 'rgba(224, 122, 95, 0.1)']
                    }
                },
                name: {
                    textStyle: {
                        color: '#3D405B',
                        fontSize: 12,
                        fontWeight: 'bold'
                    }
                }
            },
            series: [{
                name: 'Skills',
                type: 'radar',
                data: [{
                    value: [85, 75, 80, 70, 90, 95],
                    name: 'Technical Skills',
                    areaStyle: {
                        color: 'rgba(44, 95, 93, 0.3)'
                    },
                    lineStyle: {
                        color: '#2C5F5D',
                        width: 3
                    },
                    itemStyle: {
                        color: '#E07A5F',
                        borderColor: '#2C5F5D',
                        borderWidth: 2
                    }
                }],
                animationDuration: 2000,
                animationEasing: 'cubicOut'
            }]
        };
        
        chart.setOption(option);
        
        window.addEventListener('resize', function() {
            chart.resize();
        });
    }
    
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('.card-hover, .timeline-item, .project-card, .achievement-card');
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 800,
                        easing: 'easeOutCubic'
                    });
                    
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animateElements.forEach(element => {
            scrollObserver.observe(element);
        });
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero-bg');
            
            if (heroSection) {
                const rate = scrolled * -0.5;
                heroSection.style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    function initParticleBackground() {
        const container = document.getElementById('particle-container');
        if (!container) return;
        
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        container.appendChild(canvas);
        
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        
        function resizeCanvas() {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        const particles = [];
        const particleCount = 50;
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 3 + 1;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(44, 95, 93, ${this.opacity})`;
                ctx.fill();
            }
        }
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }
    
    function initMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });
        }
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    const style = document.createElement('style');
    style.textContent = `
        .color-cycling {
            animation: colorCycle 3s ease-in-out infinite;
        }
        
        @keyframes colorCycle {
            0%, 100% { color: #2C5F5D; }
            50% { color: #E07A5F; }
        }
    `;
    document.head.appendChild(style);
    
    anime({
        targets: '.card-hover',
        translateY: [-5, 5],
        duration: 3000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
        delay: anime.stagger(200)
    });
    
    document.querySelectorAll('button, .btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutCubic'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutCubic'
            });
        });
    });
    
    window.addEventListener('load', function() {
        anime({
            targets: 'body',
            opacity: [0, 1],
            duration: 1000,
            easing: 'easeOutCubic'
        });
    });
    
    window.addEventListener('error', function(e) {
        console.warn('Animation error:', e.message);
    });
    
    if (window.innerWidth < 768) {
        if (typeof particleCount !== 'undefined') {
            particleCount = 20;
        }
        
        window.removeEventListener('scroll', function() {
            const heroSection = document.querySelector('.hero-bg');
            if (heroSection) {
                heroSection.style.transform = 'none';
            }
        });
    }
    
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        anime.set('*', { duration: 0 });
    }
    
    console.log('Ingrid Budis Portfolio - All animations initialized successfully!');
});