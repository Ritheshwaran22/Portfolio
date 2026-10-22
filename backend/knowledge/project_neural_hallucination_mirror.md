# Project: Neural Hallucination Mirror

## Overview
- **Title**: Neural Hallucination Mirror
- **Category**: Computer Vision · Generative Studio
- **Tagline**: Real-time generative vision studio and interactive digital mirror that transforms live webcam video into evolving visual hallucinations.
- **GitHub Repository**: https://github.com/Ritheshwaran22/Neural-Hallucination-Mirror
- **Technologies Used**: Python, OpenCV, MediaPipe, NumPy, Computer Vision

## Key Features & Architecture
1. **Dense Optical Flow & Fluid Dynamics**:
   - Computes dense optical flow (Farneback algorithm) to advect pixel velocity fields in real time.
   - Combines optical flow advection with CPU neural person segmentation for motion-reactive dynamics.
2. **Hand Tracking & Gesture Control**:
   - Real-time 21-point 3D hand landmark tracking via MediaPipe.
   - Emits velocity-directed particle dynamics from fingertips and palm centers.
   - Gesture-driven controls for interactive effect modulation.
3. **Five Generative Visual Modes**:
   - **Liquid Ink**: Viscous fluid pigment dynamics dispersing through motion gradients.
   - **Cosmic Drift**: Particle stellar fields accelerated by physical user motion vectors.
   - **Neural Glow**: Luminescent edge illumination and activation maps tracing human silhouettes.
   - **Motion Echo**: Temporal decaying trails and chronophotographic phase overlays.
   - **Mirror Tunnel**: Recursive spatial feedback loops receding into infinite focal perspective.
4. **Performance & Stability**:
   - Optimized for smooth real-time execution on consumer CPUs without requiring a dedicated GPU.
   - Bounded temporal feedback loops prevent screen blowouts or infinite luminescence saturation.
   - Adaptive facial exposure preservation maintains recognizable facial features even during intense generative effects.
