        const canvas = document.getElementById('fireworksCanvas');
        const ctx = canvas.getContext('2d');
        let fireworks = [];

        // Set canvas size
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Particle class
        class Particle {
            constructor(x, y, color, angle, speed) {
                this.x = x;
                this.y = y;
                this.color = color;
                this.angle = angle;
                this.speed = speed;
                this.size = Math.random() * 2 + 1; // Particle size
                this.alpha = 1; // Transparency
                this.gravity = 0.02; // Gravity
            }

            update() {
                this.x += Math.cos(this.angle) * this.speed;
                this.y += Math.sin(this.angle) * this.speed;
                this.speed *= 0.98; // Speed decay
                this.alpha -= 0.015; // Gradually disappear
                this.speed -= this.gravity; // Apply gravity
            }

            draw() {
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        // Firework class
        class Firework {
            constructor(x, y, particleCount = 50) {
                this.x = x;
                this.y = y;
                this.particles = [];
                this.colors = ["#ff5733", "#ffbd33", "#33ff57", "#3357ff", "#f033ff"];

                for (let i = 0; i < particleCount; i++) {
                    const angle = Math.random() * Math.PI * 2; // Random angle
                    const speed = Math.random() * 3 + 2; // Random speed
                    const color = this.colors[Math.floor(Math.random() * this.colors.length)];
                    this.particles.push(new Particle(this.x, this.y, color, angle, speed));
                }
            }

            update() {
                this.particles.forEach((p, index) => {
                    p.update();
                    // Remove particles with 0 transparency
                    if (p.alpha <= 0) {
                        this.particles.splice(index, 1);
                    }
                });
            }

            draw() {
                this.particles.forEach(p => p.draw());
            }
        }

        // Animation loop
        function animate() {
          ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas content
            ctx.fillStyle = "#fff"; // Slight trail effect
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            fireworks.forEach((firework, index) => {
                firework.update();
                firework.draw();
                // Remove fireworks with no particles
                if (firework.particles.length === 0) {
                    fireworks.splice(index, 1);
                }
            });

            requestAnimationFrame(animate);
        }

        // Listen for click events
        document.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            fireworks.push(new Firework(x, y, 30)); // 30 represents particle count, can adjust firework size
        });

        animate();