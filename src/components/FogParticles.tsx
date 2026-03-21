import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const FogParticles: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const container = mountRef.current;
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 1, 2000);
        camera.position.z = 800;

        const renderer = new THREE.WebGLRenderer({ 
            alpha: true, 
            antialias: false, // 禁用抗锯齿以提升性能，对于模糊的粒子影响不大
            powerPreference: "high-performance" // 提示浏览器使用独立显卡
        });
        // 限制像素比例，避免在高分屏（如 Retina 屏幕）上渲染过多像素导致卡顿
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setClearColor(0x000000, 0); // Transparent background
        container.appendChild(renderer.domElement);

        // Create particles
        const geometry = new THREE.BufferGeometry();
        const particlesCount = 400; // 减少粒子数量以提升性能
        const positions = new Float32Array(particlesCount * 3);
        const colors = new Float32Array(particlesCount * 3); // 添加颜色数组
        const basePositions = new Float32Array(particlesCount * 3);
        const phases = new Float32Array(particlesCount);

        const colorCenter = new THREE.Color(0x111111); // 几乎纯黑
        const colorEdge = new THREE.Color(0xE5E5E5);   // 浅灰 (Light Gray)
        const tempColor = new THREE.Color();

        for (let i = 0; i < particlesCount; i++) {
            // Cloud shape: denser in the middle, fading out
            const u = Math.random();
            const v = Math.random();
            const theta = u * 2.0 * Math.PI;
            const phi = Math.acos(2.0 * v - 1.0);
            
            // Randomize radius, bias towards center
            const radiusRatio = Math.cbrt(Math.random()); 
            const r = radiusRatio * 400; // Slightly larger volume

            // Stretch to make it look like a cloud (wider than tall)
            const x = r * Math.sin(phi) * Math.cos(theta) * 2.0; 
            const y = r * Math.sin(phi) * Math.sin(theta) * 0.8; 
            const z = r * Math.cos(phi) * 0.8; 

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Interpolate color based on distance from center
            // 使用 Math.pow 让黑色区域向外扩张得更多 (radiusRatio 越小，越接近中心颜色)
            // Math.pow(radiusRatio, 2) 会让中间的黑色区域更大，边缘的浅色区域变窄
            const colorBlendFactor = Math.pow(radiusRatio, 2);
            tempColor.lerpColors(colorCenter, colorEdge, colorBlendFactor);
            colors[i * 3] = tempColor.r;
            colors[i * 3 + 1] = tempColor.g;
            colors[i * 3 + 2] = tempColor.b;

            basePositions[i * 3] = x;
            basePositions[i * 3 + 1] = y;
            basePositions[i * 3 + 2] = z;

            // Random phase for organic floating animation
            phases[i] = Math.random() * Math.PI * 2;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3)); // 设置顶点颜色

        // Create a soft particle texture using canvas
        const canvas = document.createElement('canvas');
        canvas.width = 64; // 降低纹理分辨率以节省内存和带宽
        canvas.height = 64;
        const context = canvas.getContext('2d');
        if (context) {
            const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
            // Much softer gradient for a fluffy cloud look
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
            gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.4)');
            gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.1)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            context.fillStyle = gradient;
            context.fillRect(0, 0, 64, 64);
        }
        const texture = new THREE.CanvasTexture(canvas);

        const material = new THREE.PointsMaterial({
            size: 600, // 增大粒子尺寸以弥补数量减少带来的体积感缺失
            map: texture,
            transparent: true,
            opacity: 0.4, // 稍微降低透明度，因为粒子变大了
            depthWrite: false,
            blending: THREE.NormalBlending,
            vertexColors: true // 启用顶点颜色，覆盖全局 color 属性
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // Mouse interaction state
        const mouse = new THREE.Vector2(-9999, -9999);
        const targetMouse = new THREE.Vector2(-9999, -9999);
        let windowHalfX = window.innerWidth / 2;
        let windowHalfY = window.innerHeight / 2;

        const onMouseMove = (event: MouseEvent) => {
            targetMouse.x = (event.clientX - windowHalfX);
            targetMouse.y = (event.clientY - windowHalfY);
        };
        window.addEventListener('mousemove', onMouseMove);

        let animationFrameId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            const time = clock.getElapsedTime();

            // Smooth mouse movement
            mouse.x += (targetMouse.x - mouse.x) * 0.05;
            mouse.y += (targetMouse.y - mouse.y) * 0.05;

            const positionsArray = particles.geometry.attributes.position.array as Float32Array;

            for (let i = 0; i < particlesCount; i++) {
                const i3 = i * 3;
                const baseX = basePositions[i3];
                const baseY = basePositions[i3 + 1];
                const baseZ = basePositions[i3 + 2];

                // Organic floating motion
                const phase = phases[i];
                const floatX = Math.sin(time * 0.3 + phase) * 30;
                const floatY = Math.cos(time * 0.4 + phase) * 30;
                const floatZ = Math.sin(time * 0.2 + phase) * 30;

                let targetX = baseX + floatX;
                let targetY = baseY + floatY;
                let targetZ = baseZ + floatZ;

                // Mouse repel logic
                const mouseWorldX = mouse.x * 1.8;
                const mouseWorldY = -mouse.y * 1.8;

                const dx = targetX - mouseWorldX;
                const dy = targetY - mouseWorldY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const maxDist = 400; // Larger interaction radius

                if (dist < maxDist) {
                    // Quadratic falloff for a much smoother push effect
                    const force = Math.pow(1 - dist / maxDist, 2); 
                    // Push particles further away
                    targetX += (dx / dist) * force * 250;
                    targetY += (dy / dist) * force * 250;
                }

                // Slower lerp for a softer, more organic "healing" of the cloud
                positionsArray[i3] += (targetX - positionsArray[i3]) * 0.03;
                positionsArray[i3 + 1] += (targetY - positionsArray[i3 + 1]) * 0.03;
                positionsArray[i3 + 2] += (targetZ - positionsArray[i3 + 2]) * 0.03;
            }

            particles.geometry.attributes.position.needsUpdate = true;
            
            // Slow organic rotation of the entire cloud
            particles.rotation.y = Math.sin(time * 0.1) * 0.05;
            particles.rotation.z = Math.cos(time * 0.08) * 0.03;

            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            if (!container) return;
            windowHalfX = window.innerWidth / 2;
            windowHalfY = window.innerHeight / 2;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(animationFrameId);
            if (container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
            texture.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div 
            ref={mountRef} 
            className="absolute inset-0 w-full h-full pointer-events-none z-0 flex items-center justify-center" 
        />
    );
};