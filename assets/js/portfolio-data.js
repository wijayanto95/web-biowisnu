/**
 * ============================================================================
 * WISNU WS — CENTRALIZED PORTFOLIO DATA (Single Source of Truth)
 * ============================================================================
 * Edit this file to update your bio, contact info, services, tech stack,
 * Computer Vision projects, and Photography gallery without touching HTML/CSS.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandShort: 'WISNU',
    brandAccent: 'WS',
    firstName: 'WISNU',
    lastName: 'WS',
    greeting: "Hello, I'm",
    roles: [
      'COMPUTER VISION ENGINEER',
      'VISUAL PHOTOGRAPHER',
      'AI & OPTICS ENTHUSIAST'
    ],
    heroBio:
      'Building intelligent real-time vision systems with deep learning and capturing human stories through moody, light-crafted photography.',
    photoPath: 'assets/img/wisnu-profile.jpg',
    badgeValue: '4+',
    badgeLabel: 'YEARS IN CV & PHOTOGRAPHY',
    aboutHeadline: 'Bridging Artificial Intelligence & Visual Storytelling.',
    aboutParagraph:
      'I combine computer vision engineering with fine-art photography—designing neural perception models that understand the visual world, while framing authentic atmosphere through prime lenses. Every pixel matters, whether in a PyTorch tensor or a low-light exposure.',
    signatureText: 'Wisnu WS',
    infoCards: [
      { id: 'INF-01', icon: 'user', label: 'Name', value: 'Wisnu WS' },
      { id: 'INF-02', icon: 'aperture', label: 'Dual Focus', value: 'Computer Vision & Photo' },
      { id: 'INF-03', icon: 'mail', label: 'Email', value: 'wijayanto.wsn@gmail.com' },
      { id: 'INF-04', icon: 'mapPin', label: 'Location', value: 'Indonesia' },
      { id: 'INF-05', icon: 'globe', label: 'Availability', value: 'Open to Work' },
      { id: 'INF-06', icon: 'send', label: 'Collaborations', value: 'CV Projects & Shoots' }
    ],
    contact: {
      email: 'wijayanto.wsn@gmail.com',
      whatsappNumber: '6289674120606',
      whatsappDisplay: '+62 896-7412-0606',
      location: 'Indonesia (Remote & On-Site)',
      resumeUrl: '#portfolio'
    },
    socials: [
      { id: 'SOC-01', name: 'GitHub', icon: 'github', url: 'https://github.com/' },
      { id: 'SOC-02', name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/' },
      { id: 'SOC-03', name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/' },
      { id: 'SOC-04', name: 'Email', icon: 'mail', url: 'mailto:wijayanto.wsn@gmail.com' }
    ]
  },

  services: [
    {
      id: 'SRV-01',
      icon: 'scan',
      title: 'Object Detection & Tracking',
      description:
        'Real-time multi-object detection, counting, and trajectory tracking powered by YOLOv8, ByteTrack, and TensorRT optimization.'
    },
    {
      id: 'SRV-02',
      icon: 'cpu',
      title: 'Edge Vision Pipelines',
      description:
        'End-to-end segmentation, OCR, and anomaly inspection deployed cleanly on NVIDIA Jetson, ONNX Runtime, and FastAPI.'
    },
    {
      id: 'SRV-03',
      icon: 'camera',
      title: 'Night & Portrait Photography',
      description:
        'Editorial portraits, street narratives, and atmospheric low-light shoots crafted with prime lenses and intentional bokeh.'
    },
    {
      id: 'SRV-04',
      icon: 'sliders',
      title: 'Computational Imaging',
      description:
        'Custom color grading, AI low-light denoising, lens calibration, and automated visual quality enhancement workflows.'
    }
  ],

  skills: [
    { id: 'SKL-01', group: 'cv', name: 'Python', icon: 'python' },
    { id: 'SKL-02', group: 'cv', name: 'C++', icon: 'cpp' },
    { id: 'SKL-03', group: 'cv', name: 'JavaScript', icon: 'javascript' },
    { id: 'SKL-04', group: 'cv', name: 'TypeScript', icon: 'typescript' },
    { id: 'SKL-05', group: 'cv', name: 'SQL', icon: 'sql' },
    { id: 'SKL-06', group: 'cv', name: 'PyTorch', icon: 'pytorch' },
    { id: 'SKL-07', group: 'cv', name: 'OpenCV', icon: 'opencv' },
    { id: 'SKL-08', group: 'cv', name: 'YOLOv8', icon: 'yolo' },
    { id: 'SKL-09', group: 'cv', name: 'TensorRT', icon: 'tensorrt' },
    { id: 'SKL-10', group: 'cv', name: 'ONNX', icon: 'onnx' },
    { id: 'SKL-11', group: 'photo', name: 'Sony Alpha', icon: 'sony' },
    { id: 'SKL-12', group: 'photo', name: 'Canon EOS', icon: 'canon' },
    { id: 'SKL-13', group: 'photo', name: '50mm f/1.4 Prime', icon: 'aperture' },
    { id: 'SKL-14', group: 'photo', name: 'Lightroom', icon: 'sliders' },
    { id: 'SKL-15', group: 'photo', name: 'Premiere Pro', icon: 'premiere' },
    { id: 'SKL-16', group: 'photo', name: 'CapCut', icon: 'capcut' },
    { id: 'SKL-17', group: 'photo', name: 'Canva', icon: 'canva' }
  ],

  portfolio: [
    {
      id: 'CV-01',
      type: 'cv',
      categoryLabel: 'Computer Vision',
      title: 'Real-Time Urban Traffic & Vehicle Analytics',
      summary:
        'Multi-class detection and speed estimation pipeline achieving 48 FPS on edge GPUs for smart intersection monitoring.',
      problem:
        'Conventional CCTV feeds only record footage passively without extracting vehicle density, directional flow, or near-miss insights.',
      solution:
        'Trained a custom YOLOv8s model paired with ByteTrack and homography perspective calibration to measure zone occupancy and velocity in real time.',
      metrics: '96.4% mAP@50 • 48 FPS (Jetson Orin)',
      tags: ['Python', 'YOLOv8', 'OpenCV', 'ByteTrack', 'TensorRT'],
      imageUrl: 'assets/img/cv-traffic.jpg',
      repoUrl: 'https://github.com/',
      demoUrl: '#contact'
    },
    {
      id: 'CV-02',
      type: 'cv',
      categoryLabel: 'Computer Vision',
      title: 'PCB Micro-Defect & Solder Anomaly Inspector',
      summary:
        'High-resolution industrial segmentation system identifying missing solder joints and surface scratches on assembly lines.',
      problem:
        'Manual microscope inspection caused operator fatigue and missed sub-millimeter solder bridges during high-throughput shifts.',
      solution:
        'Built an automated patch-based PatchCore & U-Net anomaly detector with confidence heatmaps and REST webhook alerts.',
      metrics: '99.1% Recall • 18ms Inference/Frame',
      tags: ['PyTorch', 'ONNX', 'Segmentation', 'FastAPI'],
      imageUrl: 'assets/img/cv-defect.jpg',
      repoUrl: 'https://github.com/',
      demoUrl: '#contact'
    },
    {
      id: 'CV-03',
      type: 'cv',
      categoryLabel: 'Computer Vision',
      title: 'Multi-Person Pose & Ergonomic Risk Tracker',
      summary:
        'Real-time skeletal keypoint estimation computing joint angles to flag unsafe lifting postures in warehouse spaces.',
      problem:
        'Workplace ergonomics assessments relied on periodic manual observation rather than continuous objective posture metrics.',
      solution:
        'Implemented lightweight 2D-to-3D pose estimation with temporal smoothing and angle threshold alerts via WebSocket.',
      metrics: '32 FPS Multi-Person • Zero Cloud Latency',
      tags: ['MediaPipe', 'PyTorch', 'OpenCV', 'PoseNet'],
      imageUrl: 'assets/img/cv-pose.jpg',
      repoUrl: 'https://github.com/',
      demoUrl: '#contact'
    },
    {
      id: 'PHO-01',
      type: 'photo',
      categoryLabel: 'Photography',
      title: 'Wayang Kulit & Dalang Heritage',
      summary:
        'Warm-lit Javanese shadow puppet performance capturing the focus of the dalang and intricate silhouette artistry.',
      location: 'Yogyakarta Cultural Performance',
      camera: 'Instagram Portfolio',
      lens: 'Cultural Documentary Series',
      exif: 'Instagram Series • @wisnu.ws',
      tags: ['Culture', 'Stage Light', 'Documentary'],
      imageUrl: 'assets/img/photo-wayang-dalang.jpg',
      instagramUrl: 'https://www.instagram.com/p/DMAGSE6xC3L/?img_index=1'
    },
    {
      id: 'PHO-02',
      type: 'photo',
      categoryLabel: 'Photography',
      title: 'Karnaval Imogiri — Cultural Parade',
      summary:
        'Vibrant multi-frame storytelling of traditional Javanese parade ensembles and ceremonial archers in motion.',
      location: 'Imogiri, Yogyakarta',
      camera: 'Instagram Portfolio',
      lens: 'Street & Event Series',
      exif: 'Instagram Series • Event Coverage',
      tags: ['Karnaval', 'Imogiri', 'Storytelling'],
      imageUrl: 'assets/img/photo-karnaval-imogiri.jpg',
      instagramUrl: 'https://www.instagram.com/p/DbFcxZPmB0s/?img_index=1'
    },
    {
      id: 'PHO-03',
      type: 'photo',
      categoryLabel: 'Photography',
      title: 'Night Stage Wayang Festival',
      summary:
        'Open-air nocturnal stage framing the glowing kelir screen surrounded by traditional performers in batik.',
      location: 'Outdoor Cultural Night Stage',
      camera: 'Instagram Portfolio',
      lens: 'Night Festival Series',
      exif: 'Instagram Series • Low-Light Stage',
      tags: ['Wayang', 'Night Stage', 'Heritage'],
      imageUrl: 'assets/img/photo-wayang-stage.jpg',
      instagramUrl: 'https://www.instagram.com/p/Df2Vi9KmNlK/?img_index=1'
    },
    {
      id: 'PHO-04',
      type: 'photo',
      categoryLabel: 'Photography',
      title: 'Live Concert & Stage Spotlights',
      summary:
        'Atmospheric live band set framed beneath piercing cyan and amber concert beams with crowd silhouettes.',
      location: 'Live Music Stage',
      camera: 'Instagram Portfolio',
      lens: 'Concert & Music Series',
      exif: 'Instagram Series • Concert Lighting',
      tags: ['Concert', 'Stage Beams', 'Live Music'],
      imageUrl: 'assets/img/photo-concert-stage.jpg',
      instagramUrl: 'https://www.instagram.com/p/Dfrs1lNmP6_/?img_index=1'
    }
  ],

  stats: [
    { id: 'STT-01', icon: 'cpu', target: 18, suffix: '+', label: 'CV Models Built' },
    { id: 'STT-02', icon: 'camera', target: 45, suffix: '+', label: 'Photo Series Shot' },
    { id: 'STT-03', icon: 'award', target: 4, suffix: '+', label: 'Years Experience' },
    { id: 'STT-04', icon: 'target', target: 98, suffix: '%', label: 'Detection Precision' }
  ],

  gearHighlight: [
    {
      id: 'GR-01',
      badge: 'COMPUTE',
      title: 'PyTorch + TensorRT + ONNX',
      detail: 'Quantized FP16/INT8 vision inference pipelines tuned for sub-25ms edge latency.'
    },
    {
      id: 'GR-02',
      badge: 'CAMERAS & OPTICS',
      title: 'Sony Alpha & Canon EOS + Prime Glass',
      detail: 'Dual camera bodies paired with fast f/1.4–f/1.8 primes for crisp low-light and stage work.'
    },
    {
      id: 'GR-03',
      badge: 'POST-PRODUCTION',
      title: 'Lightroom • Premiere Pro • CapCut • Canva',
      detail: 'End-to-end RAW color grading, cinematic video cuts, and clean visual storytelling.'
    }
  ]
};
