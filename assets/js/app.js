/**
 * ============================================================================
 * WISNU WS — INTERACTIVE PORTFOLIO ENGINE
 * Clean DOM Rendering, Event Delegation, Scroll Animations & Lightbox
 * ============================================================================
 */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA || {};

  // Static inline SVG icon library (no external dependencies, sharp vector aesthetic)
  var ICONS = {
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke-linecap="round"/>' +
      '<circle cx="12" cy="7" r="4"/></svg>',
    aperture:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="12" cy="12" r="10"/>' +
      '<line x1="14.31" y1="8" x2="20.05" y2="17.94"/>' +
      '<line x1="9.69" y1="8" x2="21.17" y2="8"/>' +
      '<line x1="7.38" y1="12" x2="13.12" y2="2.06"/>' +
      '<line x1="9.69" y1="16" x2="3.95" y2="6.06"/>' +
      '<line x1="14.31" y1="16" x2="2.83" y2="16"/>' +
      '<line x1="16.62" y1="12" x2="10.88" y2="21.94"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<rect x="2" y="4" width="20" height="16" rx="2"/>' +
      '<path d="M22 6L12 13L2 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>' +
      '<circle cx="12" cy="10" r="3"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="12" cy="12" r="10"/>' +
      '<line x1="2" y1="12" x2="22" y2="12"/>' +
      '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M22 2L11 13" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M22 2L15 22L11 13L2 9L22 2Z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    scan:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M3 7V5a2 2 0 0 1 2-2h2" stroke-linecap="round"/>' +
      '<path d="M17 3h2a2 2 0 0 1 2 2v2" stroke-linecap="round"/>' +
      '<path d="M21 17v2a2 2 0 0 1-2 2h-2" stroke-linecap="round"/>' +
      '<path d="M7 21H5a2 2 0 0 1-2-2v-2" stroke-linecap="round"/>' +
      '<rect x="7" y="7" width="10" height="10" rx="1"/></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<rect x="4" y="4" width="16" height="16" rx="2"/>' +
      '<rect x="9" y="9" width="6" height="6"/>' +
      '<line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>' +
      '<line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>' +
      '<line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>' +
      '<line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    camera:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>' +
      '<circle cx="12" cy="13" r="4"/></svg>',
    sliders:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>' +
      '<line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>' +
      '<line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>' +
      '<line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/>' +
      '<line x1="17" y1="16" x2="23" y2="16"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="12" cy="8" r="7"/>' +
      '<polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    target:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>' +
      '<rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>' +
      '<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>' +
      '<line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' +
      '<polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    zoom:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' +
      '<line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    python:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M12 2c-3 0-4 1.4-4 3.5V8h5v1H6.5C4.5 9 3 10.5 3 13s1.5 4 3.5 4H8v-2.5c0-2 1.5-3.5 3.5-3.5h4c1.5 0 2.5-1 2.5-2.5V5.5C18 3.4 16 2 12 2z"/>' +
      '<path d="M12 22c3 0 4-1.4 4-3.5V16h-5v-1h6.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.5c0 2-1.5 3.5-3.5 3.5h-4C7 13 6 14 6 15.5v3C6 20.6 8 22 12 22z"/></svg>',
    pytorch:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M12 2v6l4.5-2.5"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><circle cx="15" cy="9" r="1"/></svg>',
    opencv:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<circle cx="12" cy="6" r="3"/><circle cx="6.5" cy="16.5" r="3"/><circle cx="17.5" cy="16.5" r="3"/></svg>',
    yolo:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/>' +
      '<line x1="3" y1="12" x2="8" y2="12"/><line x1="16" y1="12" x2="21" y2="12"/></svg>',
    tensorrt:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    onnx:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/>' +
      '<line x1="12" y1="22" x2="12" y2="12"/><line x1="21" y1="7" x2="12" y2="12"/><line x1="3" y1="7" x2="12" y2="12"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  // Authentic full-color brand logos for Tools & Camera Gear section
  var BRAND_ICONS = {
    python:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<path fill="#3776AB" d="M23.8 4C13.6 4 14.3 8.4 14.3 8.4v4.6h9.7v1.4H10.4S4 13.7 4 23.7c0 10 5.6 9.6 5.6 9.6h3.3v-4.6s-.2-5.6 5.5-5.6h9.5s5.3.1 5.3-5.1V9.3S34 4 23.8 4zm-5.3 3.1a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z"/>' +
      '<path fill="#FFD43B" d="M24.2 44c10.2 0 9.5-4.4 9.5-4.4v-4.6H24v-1.4h13.6s6.4.7 6.4-9.3c0-10-5.6-9.6-5.6-9.6h-3.3v4.6s.2 5.6-5.5 5.6h-9.5s-5.3-.1-5.3 5.1v8.7S14 44 24.2 44zm5.3-3.1a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z"/>' +
      '</svg>',
    pytorch:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<path fill="#EE4C2C" d="M35.3 14.7l-3.4 3.4a12 12 0 1 1-17 0l8.5-8.5.6-.6V3l-12.5 12.5a16.8 16.8 0 1 0 23.8-.8z"/>' +
      '<circle fill="#EE4C2C" cx="30.6" cy="11.4" r="2.7"/>' +
      '</svg>',
    opencv:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="24" cy="13.5" r="6.5" fill="none" stroke="#FF2B2B" stroke-width="4.6" stroke-dasharray="30 12" transform="rotate(122 24 13.5)"/>' +
      '<circle cx="14" cy="31" r="6.5" fill="none" stroke="#00D26A" stroke-width="4.6" stroke-dasharray="30 12" transform="rotate(8 14 31)"/>' +
      '<circle cx="34" cy="31" r="6.5" fill="none" stroke="#2979FF" stroke-width="4.6" stroke-dasharray="30 12" transform="rotate(-118 34 31)"/>' +
      '</svg>',
    yolo:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="9" fill="#042AFF"/>' +
      '<path d="M12 16v-3a2 2 0 0 1 2-2h3M31 11h3a2 2 0 0 1 2 2v3M36 32v3a2 2 0 0 1-2 2h-3M17 37h-3a2 2 0 0 1-2-2v-3" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<path d="M15.5 18.5L21 25.5v5.5h2.5v-5.5l5.5-7h-2.8l-3.9 5.2-4-5.2h-2.8z" fill="#FFFFFF"/>' +
      '<circle cx="32.5" cy="24.5" r="3" fill="#38BDF8"/>' +
      '</svg>',
    tensorrt:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="9" fill="#76B900"/>' +
      '<path fill="#FFFFFF" d="M23.5 16.5c-5.8 0-10.7 3.2-13.2 7.5 2.5 4.3 7.4 7.5 13.2 7.5 4.2 0 7.9-1.7 10.5-4.3l-2.8-2.2c-1.9 1.9-4.7 3-7.7 3-4.1 0-7.7-2-9.5-5 1.8-3 5.4-5 9.5-5 3.1 0 5.9 1.2 7.9 3.2l2.7-2.2c-2.6-2.7-6.3-4.5-10.6-4.5z"/>' +
      '<circle cx="23.5" cy="24" r="3.4" fill="#FFFFFF"/>' +
      '</svg>',
    onnx:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5" fill="#0F172A" stroke="#005CED" stroke-width="2.5"/>' +
      '<polygon points="24,5 41,14.5 24,24 7,14.5" fill="#005CED"/>' +
      '<polygon points="24,24 41,14.5 41,33.5 24,43" fill="#1E40AF"/>' +
      '<polygon points="24,24 24,43 7,33.5 7,14.5" fill="#3B82F6"/>' +
      '<circle cx="24" cy="24" r="4.5" fill="#FFFFFF"/>' +
      '</svg>',
    camera:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M16 11h16l3 4h6a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3h6l3-4z" fill="#27272A" stroke="#71717A" stroke-width="1.8"/>' +
      '<rect x="7" y="15" width="34" height="4" fill="#3F3F46"/>' +
      '<circle cx="24" cy="27" r="8.5" fill="#09090B" stroke="#D4D4D8" stroke-width="2"/>' +
      '<circle cx="24" cy="27" r="5" fill="#0EA5E9" fill-opacity="0.35" stroke="#38BDF8" stroke-width="1.4"/>' +
      '<circle cx="26" cy="25" r="1.6" fill="#E0F2FE"/>' +
      '<circle cx="37" cy="21" r="1.8" fill="#FF5E14"/>' +
      '</svg>',
    aperture:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="24" cy="24" r="19" fill="#18181B" stroke="#A1A1AA" stroke-width="2.2"/>' +
      '<circle cx="24" cy="24" r="14" fill="#0F172A" stroke="#38BDF8" stroke-width="1.4"/>' +
      '<circle cx="24" cy="24" r="9.5" fill="#1E293B" stroke="#FF5E14" stroke-width="1.4"/>' +
      '<path d="M24 10l4 8.5M36.1 17l-9 3.2M36.1 31l-7.2-6.2M24 38l-4-8.5M11.9 31l9-3.2M11.9 17l7.2 6.2" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="24" cy="24" r="3.8" fill="#020617"/>' +
      '<circle cx="21.5" cy="21.5" r="1.5" fill="#7DD3FC"/>' +
      '</svg>',
    sliders:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="9" fill="#001E36" stroke="#31A8FF" stroke-width="2.2"/>' +
      '<path fill="#31A8FF" d="M14.5 16h3.6v13h6.6v3H14.5V16zm13.2 4.3h3.2l.2 2c.9-1.4 2.2-2.3 3.9-2.3.5 0 .9.1 1.2.2v3.3c-.4-.1-.9-.2-1.4-.2-1.7 0-3 .9-3.5 2.4V32h-3.6V20.3z"/>' +
      '</svg>',
    cpp:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#00599C"/>' +
      '<polygon points="24,4 42,14 42,34 24,24" fill="#004482" opacity="0.55"/>' +
      '<polygon points="24,24 42,34 24,44 6,34" fill="#004482" opacity="0.8"/>' +
      '<path d="M23.5 17.5a7.5 7.5 0 1 0 0 13" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M29 24h5M31.5 21.5v5M36.5 24h5M39 21.5v5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>' +
      '</svg>',
    javascript:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="6" fill="#F7DF1E"/>' +
      '<path fill="#000000" d="M24.2 35.8c0 3.7-2.2 5.4-5.4 5.4-2.9 0-4.6-1.5-5.4-3.3l2.9-1.8c.6 1 1.1 1.8 2.3 1.8 1.2 0 1.9-.5 1.9-2.3V23.2h3.7v12.6zm10.6 5.4c-3.4 0-5.6-1.6-6.7-3.8l2.9-1.7c.8 1.3 1.8 2.2 3.6 2.2 1.5 0 2.5-.8 2.5-1.8 0-1.3-1-1.7-2.7-2.5l-.9-.4c-2.7-1.1-4.4-2.6-4.4-5.6 0-2.8 2.1-4.9 5.4-4.9 2.4 0 4.1.8 5.3 3l-2.9 1.8c-.6-1.1-1.3-1.6-2.4-1.6-1.1 0-1.8.7-1.8 1.6 0 1.1.7 1.6 2.3 2.3l.9.4c3.1 1.3 4.9 2.7 4.9 5.8 0 3.3-2.6 5.2-6 5.2z"/>' +
      '</svg>',
    typescript:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="6" fill="#3178C6"/>' +
      '<path fill="#FFFFFF" d="M12.5 23.2h12.2v3h-4.3v12.3h-3.6V26.2h-4.3v-3zm21.8 15.6c-3.1 0-5.2-1.4-6.2-3.4l2.7-1.6c.7 1.2 1.7 2 3.3 2 1.4 0 2.3-.7 2.3-1.6 0-1.1-.9-1.5-2.5-2.2l-.9-.4c-2.5-1-4.1-2.4-4.1-5.1 0-2.5 2-4.4 5-4.4 2.2 0 3.7.7 4.8 2.7l-2.6 1.7c-.6-1-1.2-1.4-2.2-1.4-1 0-1.6.6-1.6 1.4 0 1 .6 1.4 2.1 2.1l.9.4c2.9 1.2 4.5 2.5 4.5 5.3 0 3-2.4 4.9-5.6 4.9z"/>' +
      '</svg>',
    sql:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="24" cy="12.5" rx="14" ry="5.5" fill="#0EA5E9" stroke="#7DD3FC" stroke-width="1.6"/>' +
      '<path d="M10 12.5v21c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5v-21" fill="#0369A1" stroke="#38BDF8" stroke-width="1.6"/>' +
      '<path d="M10 20c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5" fill="none" stroke="#7DD3FC" stroke-width="1.5"/>' +
      '<path d="M10 27.5c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5" fill="none" stroke="#7DD3FC" stroke-width="1.5"/>' +
      '<text x="24" y="34.5" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="8.5" font-weight="700">SQL</text>' +
      '</svg>',
    sony:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="10" width="38" height="28" rx="6" fill="#18181B" stroke="#71717A" stroke-width="1.8"/>' +
      '<circle cx="24" cy="25" r="7.5" fill="#09090B" stroke="#FF7A00" stroke-width="2.2"/>' +
      '<circle cx="24" cy="25" r="4" fill="#38BDF8" fill-opacity="0.35" stroke="#7DD3FC" stroke-width="1.2"/>' +
      '<text x="24" y="16.2" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="6.4" font-weight="800" letter-spacing="1.2">SONY</text>' +
      '</svg>',
    canon:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="10" width="38" height="28" rx="6" fill="#18181B" stroke="#71717A" stroke-width="1.8"/>' +
      '<circle cx="24" cy="25" r="7.5" fill="#09090B" stroke="#DC2626" stroke-width="2.4"/>' +
      '<circle cx="24" cy="25" r="4" fill="#1E293B" stroke="#E4E4E7" stroke-width="1.2"/>' +
      '<text x="24" y="16.2" text-anchor="middle" fill="#EF4444" font-family="sans-serif" font-size="6.6" font-weight="800" letter-spacing="0.7">Canon</text>' +
      '</svg>',
    premiere:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="9" fill="#00005B" stroke="#9999FF" stroke-width="2.2"/>' +
      '<path fill="#9999FF" d="M14.5 16h5.4c3.6 0 5.8 1.9 5.8 5.2 0 3.4-2.3 5.4-6 5.4h-1.8V32h-3.4V16zm3.4 7.7h1.7c1.8 0 2.7-.9 2.7-2.4s-.9-2.4-2.7-2.4h-1.7v4.8zm9.4-3.4h3l.2 2c.8-1.4 2-2.3 3.7-2.3.5 0 .9.1 1.2.2v3.2c-.4-.1-.9-.2-1.4-.2-1.6 0-2.8.9-3.3 2.4V32h-3.4V20.3z"/>' +
      '</svg>',
    capcut:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="5" y="5" width="38" height="38" rx="9" fill="#111114" stroke="#E4E4E7" stroke-width="2"/>' +
      '<path d="M13 18.5l22 11M35 18.5l-22 11" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M14 14.5h15a3 3 0 0 1 3 3v1M34 33.5H19a3 3 0 0 1-3-3v-1" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>' +
      '</svg>',
    canva:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#00C4CC"/><stop offset="55%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#7D2AE8"/></linearGradient></defs>' +
      '<circle cx="24" cy="24" r="19" fill="url(#canvaGrad)"/>' +
      '<path d="M29.8 18.6c-1.1-1.2-2.6-1.9-4.5-1.9-4.3 0-7.8 3.9-7.8 8.7 0 3.7 2.2 6.2 5.4 6.2 2.4 0 4.5-1.3 5.9-3.2" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>' +
      '</svg>'
  };

  var state = {
    activeFilter: 'all',
    lightboxPhotos: [],
    lightboxIndex: 0,
    revealObserver: null
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === 'string') {
      node.textContent = text;
    }
    return node;
  }

  function createIconSpan(iconKey, className) {
    var span = el('span', className || '');
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = ICONS[iconKey] || ICONS.cpu;
    return span;
  }

  function showToast(message, type) {
    var container = document.getElementById('toast-container');
    if (!container) return;

    var toast = el('div', 'toast ' + (type === 'error' ? 'toast-error' : 'toast-success'));
    var text = el('p', 'toast-text', message);
    toast.appendChild(text);
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 260);
    }, 4200);
  }

  /* --------------------------------------------------------------------------
     POPULATE PROFILE, ABOUT, SERVICES, SKILLS, STATS, CONTACT
     -------------------------------------------------------------------------- */
  function renderProfile() {
    var p = DATA.profile;
    if (!p) return;

    document.getElementById('nav-brand-white').textContent = p.brandShort;
    document.getElementById('nav-brand-orange').textContent = p.brandAccent;
    document.getElementById('hero-greeting-text').textContent = p.greeting;
    document.getElementById('hero-first-name').textContent = p.firstName;
    document.getElementById('hero-last-name').textContent = p.lastName;
    document.getElementById('hero-bio').textContent = p.heroBio;
    document.getElementById('hero-badge-value').textContent = p.badgeValue;
    document.getElementById('hero-badge-label').textContent = p.badgeLabel;

    var img = document.getElementById('hero-profile-img');
    if (img && p.photoPath) {
      img.src = p.photoPath;
    }

    document.getElementById('about-headline').textContent = p.aboutHeadline;
    document.getElementById('about-paragraph').textContent = p.aboutParagraph;
    document.getElementById('about-signature').textContent = p.signatureText;

    renderSocialLinks('hero-social-links', p.socials);
    renderSocialLinks('footer-social-links', p.socials);
    renderInfoCards(p.infoCards);
    renderDirectContact(p.contact);
  }

  function renderSocialLinks(targetId, socials) {
    var container = document.getElementById(targetId);
    if (!container || !Array.isArray(socials)) return;
    container.innerHTML = '';

    socials.forEach(function (item) {
      var a = el('a', 'social-btn');
      a.href = item.url;
      if (item.url.indexOf('http') === 0) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.setAttribute('aria-label', item.name);
      a.title = item.name;
      a.innerHTML = ICONS[item.icon] || ICONS.globe;
      container.appendChild(a);
    });
  }

  function renderInfoCards(cards) {
    var grid = document.getElementById('about-info-grid');
    if (!grid || !Array.isArray(cards)) return;
    grid.innerHTML = '';

    cards.forEach(function (card) {
      var box = el('div', 'info-card');
      var iconBox = createIconSpan(card.icon, 'info-icon-box');
      var meta = el('div', 'info-meta');
      meta.appendChild(el('span', 'info-label', card.label));
      meta.appendChild(el('span', 'info-value', card.value));
      box.appendChild(iconBox);
      box.appendChild(meta);
      grid.appendChild(box);
    });
  }

  function renderServices() {
    var grid = document.getElementById('services-grid');
    if (!grid || !Array.isArray(DATA.services)) return;
    grid.innerHTML = '';

    DATA.services.forEach(function (srv, idx) {
      var card = el('article', 'service-card reveal');
      if (idx % 2 === 1) {
        card.className += ' reveal-delay-1';
      }
      card.appendChild(createIconSpan(srv.icon, 'service-icon'));
      card.appendChild(el('h3', 'service-title', srv.title));
      card.appendChild(el('p', 'service-desc', srv.description));
      grid.appendChild(card);
    });
  }

  function renderSkills() {
    var container = document.getElementById('skills-row');
    if (!container || !Array.isArray(DATA.skills)) return;
    container.innerHTML = '';

    var groups = [
      {
        key: 'cv',
        title: 'PROGRAMMING & COMPUTER VISION STACK',
        icon: 'scan'
      },
      {
        key: 'photo',
        title: 'CAMERA GEAR & CREATIVE EDITING',
        icon: 'camera'
      }
    ];

    groups.forEach(function (groupDef, idx) {
      var groupItems = DATA.skills.filter(function (item) {
        return item.group === groupDef.key;
      });
      if (groupItems.length === 0) return;

      var block = el('div', 'skill-group-block reveal' + (idx > 0 ? ' reveal-delay-1' : ''));

      var header = el('div', 'skill-group-header');
      header.appendChild(createIconSpan(groupDef.icon, 'skill-group-icon'));
      header.appendChild(el('h3', 'skill-group-title', groupDef.title));
      block.appendChild(header);

      var grid = el('div', 'skills-group-grid');
      groupItems.forEach(function (skill) {
        var chip = el('div', 'skill-chip');
        var iconWrap = el('span', 'skill-chip-icon');
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.innerHTML = BRAND_ICONS[skill.icon] || ICONS[skill.icon] || ICONS.cpu;
        chip.appendChild(iconWrap);
        chip.appendChild(el('span', 'skill-chip-name', skill.name));
        grid.appendChild(chip);
      });

      block.appendChild(grid);
      container.appendChild(block);
    });
  }

  function renderStats() {
    var grid = document.getElementById('stats-grid');
    if (!grid || !Array.isArray(DATA.stats)) return;
    grid.innerHTML = '';

    DATA.stats.forEach(function (stat) {
      var item = el('div', 'stat-item reveal');
      item.appendChild(createIconSpan(stat.icon, 'stat-circle'));

      var textWrap = el('div');
      var num = el('div', 'stat-number', '0' + stat.suffix);
      num.setAttribute('data-target', String(stat.target));
      num.setAttribute('data-suffix', stat.suffix || '');
      textWrap.appendChild(num);
      textWrap.appendChild(el('span', 'stat-label', stat.label));

      item.appendChild(textWrap);
      grid.appendChild(item);
    });
  }

  function renderGearHighlights() {
    var list = document.getElementById('gear-highlight-list');
    if (!list || !Array.isArray(DATA.gearHighlight)) return;
    list.innerHTML = '';

    DATA.gearHighlight.forEach(function (gear) {
      var card = el('div', 'gear-card');
      card.appendChild(el('span', 'gear-badge', gear.badge));
      card.appendChild(el('h3', 'gear-title', gear.title));
      card.appendChild(el('p', 'gear-detail', gear.detail));
      list.appendChild(card);
    });
  }

  function renderDirectContact(contact) {
    var wrap = document.getElementById('direct-contact-items');
    if (!wrap || !contact) return;
    wrap.innerHTML = '';

    var lines = [
      { icon: 'mail', text: contact.email, href: 'mailto:' + contact.email },
      {
        icon: 'phone',
        text: contact.whatsappDisplay,
        href: 'https://wa.me/' + contact.whatsappNumber
      },
      { icon: 'mapPin', text: contact.location, href: null }
    ];

    lines.forEach(function (entry) {
      var row = el('div', 'contact-line');
      row.appendChild(createIconSpan(entry.icon, 'contact-line-icon'));
      if (entry.href) {
        var link = el('a', '', entry.text);
        link.href = entry.href;
        if (entry.href.indexOf('http') === 0) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        row.appendChild(link);
      } else {
        row.appendChild(el('span', '', entry.text));
      }
      wrap.appendChild(row);
    });
  }

  /* --------------------------------------------------------------------------
     PORTFOLIO GRID & FILTERING (Event Delegation via data-id)
     -------------------------------------------------------------------------- */
  function updateFilterCounts() {
    var items = DATA.portfolio || [];
    var cvCount = items.filter(function (i) {
      return i.type === 'cv';
    }).length;
    var photoCount = items.filter(function (i) {
      return i.type === 'photo';
    }).length;

    document.getElementById('count-all').textContent = String(items.length);
    document.getElementById('count-cv').textContent = String(cvCount);
    document.getElementById('count-photo').textContent = String(photoCount);
  }

  function renderPortfolio(filterType) {
    var container = document.getElementById('portfolio-grid');
    if (!container) return;
    container.innerHTML = '';

    var groups = [
      {
        type: 'cv',
        eyebrow: 'AI & PERCEPTION',
        title: 'Computer Vision Projects',
        icon: 'scan',
        gridClass: 'portfolio-grid is-cv-grid'
      },
      {
        type: 'photo',
        eyebrow: 'VISUAL STORYTELLING',
        title: 'Photography Portfolio',
        icon: 'camera',
        gridClass: 'portfolio-grid is-photo-grid'
      }
    ];

    groups.forEach(function (groupDef) {
      if (filterType !== 'all' && filterType !== groupDef.type) return;

      var groupItems = (DATA.portfolio || []).filter(function (entry) {
        return entry.type === groupDef.type;
      });
      if (!groupItems.length) return;

      var sectionBlock = el('div', 'portfolio-section-group');

      var groupHeader = el('div', 'portfolio-group-header reveal');
      var headerLeft = el('div', 'portfolio-group-title-wrap');
      headerLeft.appendChild(createIconSpan(groupDef.icon, 'portfolio-group-icon'));

      var titleTextWrap = el('div');
      titleTextWrap.appendChild(el('span', 'portfolio-group-eyebrow', groupDef.eyebrow));
      titleTextWrap.appendChild(el('h3', 'portfolio-group-title', groupDef.title));
      headerLeft.appendChild(titleTextWrap);

      groupHeader.appendChild(headerLeft);
      groupHeader.appendChild(
        el(
          'span',
          'portfolio-group-count',
          String(groupItems.length) + (groupDef.type === 'cv' ? ' Projects' : ' Works')
        )
      );
      sectionBlock.appendChild(groupHeader);

      var groupGrid = el('div', groupDef.gridClass);
      groupItems.forEach(function (item, idx) {
        var delayClass = idx % 3 === 1 ? ' reveal-delay-1' : idx % 3 === 2 ? ' reveal-delay-2' : '';
        var card = el('article', 'portfolio-card reveal' + delayClass);
        var trigger = el('button', 'card-trigger-area');
        trigger.type = 'button';
        trigger.setAttribute('data-id', item.id);
        trigger.setAttribute('aria-label', 'Open ' + item.title);

        var thumb = el('div', 'portfolio-thumb' + (item.type === 'photo' ? ' is-photo-thumb' : ''));
        var img = el('img');
        img.src = item.imageUrl;
        img.alt = item.title;
        img.loading = 'lazy';
        thumb.appendChild(img);

        var badge = el(
          'span',
          'portfolio-badge ' + (item.type === 'cv' ? 'is-cv' : 'is-photo'),
          item.categoryLabel
        );
        thumb.appendChild(badge);

        var viewfinder = el('div', 'viewfinder-overlay');
        viewfinder.setAttribute('aria-hidden', 'true');
        viewfinder.appendChild(el('span', 'vf-corner vf-tl'));
        viewfinder.appendChild(el('span', 'vf-corner vf-tr'));
        viewfinder.appendChild(el('span', 'vf-corner vf-bl'));
        viewfinder.appendChild(el('span', 'vf-corner vf-br'));
        viewfinder.appendChild(el('span', 'vf-reticle'));
        viewfinder.appendChild(
          el('span', 'vf-status', item.type === 'cv' ? 'AF-C \u2022 TRACK' : 'AF-S \u2022 RAW')
        );
        thumb.appendChild(viewfinder);

        trigger.appendChild(thumb);

        var body = el('div', 'portfolio-card-body');
        var head = el('div', 'portfolio-card-head');
        head.appendChild(el('h3', 'portfolio-card-title', item.title));

        var iconWrap = createIconSpan(
          item.type === 'cv' ? 'external' : 'zoom',
          'portfolio-open-btn'
        );
        head.appendChild(iconWrap);
        body.appendChild(head);

        body.appendChild(el('p', 'portfolio-card-desc', item.summary));

        if (item.type === 'cv' && item.metrics) {
          body.appendChild(el('div', 'portfolio-meta-line', item.metrics));
        } else if (item.type === 'photo' && item.exif) {
          body.appendChild(el('div', 'portfolio-meta-line', item.exif));
        }

        if (Array.isArray(item.tags) && item.tags.length > 0) {
          var tagList = el('div', 'tag-list');
          item.tags.forEach(function (tagText) {
            tagList.appendChild(el('span', 'tag-pill', tagText));
          });
          body.appendChild(tagList);
        }

        trigger.appendChild(body);
        card.appendChild(trigger);

        if (item.type === 'photo' && item.instagramUrl) {
          var cardFooter = el('div', 'portfolio-card-footer');
          var igLink = el('a', 'ig-post-link');
          igLink.href = item.instagramUrl;
          igLink.target = '_blank';
          igLink.rel = 'noopener noreferrer';
          igLink.appendChild(createIconSpan('instagram', 'ig-post-icon'));
          igLink.appendChild(el('span', '', 'View on Instagram'));
          cardFooter.appendChild(igLink);
          card.appendChild(cardFooter);
        }

        groupGrid.appendChild(card);
      });

      sectionBlock.appendChild(groupGrid);
      container.appendChild(sectionBlock);
    });

    if (state.revealObserver) {
      observeRevealElements(container.querySelectorAll('.reveal'));
    }
  }

  function setupPortfolioInteractions() {
    var tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-filter') || 'all';
        state.activeFilter = filter;

        tabs.forEach(function (btn) {
          var isSelected = btn === tab;
          btn.classList.toggle('active', isSelected);
          btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });

        renderPortfolio(filter);
      });
    });

    // Event delegation for portfolio cards
    var grid = document.getElementById('portfolio-grid');
    if (grid) {
      grid.addEventListener('click', function (event) {
        var trigger = event.target.closest('[data-id]');
        if (!trigger) return;

        var id = trigger.getAttribute('data-id');
        var item = (DATA.portfolio || []).find(function (entry) {
          return entry.id === id;
        });
        if (!item) return;

        if (item.type === 'cv') {
          openCvModal(item);
        } else {
          openPhotoLightbox(item.id);
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     CV PROJECT MODAL & PHOTOGRAPHY LIGHTBOX
     -------------------------------------------------------------------------- */
  function openCvModal(item) {
    var modal = document.getElementById('cv-modal');
    if (!modal) return;

    document.getElementById('cv-modal-img').src = item.imageUrl;
    document.getElementById('cv-modal-img').alt = item.title;
    document.getElementById('cv-modal-metrics').textContent = item.metrics || '';
    document.getElementById('cv-modal-title').textContent = item.title;
    document.getElementById('cv-modal-summary').textContent = item.summary;
    document.getElementById('cv-modal-problem').textContent = item.problem || '';
    document.getElementById('cv-modal-solution').textContent = item.solution || '';

    var tagsEl = document.getElementById('cv-modal-tags');
    tagsEl.innerHTML = '';
    (item.tags || []).forEach(function (t) {
      tagsEl.appendChild(el('span', 'tag-pill', t));
    });

    var repoLink = document.getElementById('cv-modal-repo');
    repoLink.href = item.repoUrl || '#';

    modal.hidden = false;
    requestAnimationFrame(function () {
      modal.classList.add('open');
    });
    document.body.classList.add('modal-open');
  }

  function closeCvModal() {
    var modal = document.getElementById('cv-modal');
    if (!modal || modal.hidden) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(function () {
      modal.hidden = true;
    }, 240);
  }

  function openPhotoLightbox(photoId) {
    var lightbox = document.getElementById('photo-lightbox');
    if (!lightbox) return;

    state.lightboxPhotos = (DATA.portfolio || []).filter(function (i) {
      return i.type === 'photo';
    });
    state.lightboxIndex = state.lightboxPhotos.findIndex(function (p) {
      return p.id === photoId;
    });
    if (state.lightboxIndex < 0) state.lightboxIndex = 0;

    updateLightboxSlide();

    lightbox.hidden = false;
    requestAnimationFrame(function () {
      lightbox.classList.add('open');
    });
    document.body.classList.add('modal-open');
  }

  function updateLightboxSlide() {
    var photo = state.lightboxPhotos[state.lightboxIndex];
    if (!photo) return;

    document.getElementById('lightbox-img').src = photo.imageUrl;
    document.getElementById('lightbox-img').alt = photo.title;
    document.getElementById('lightbox-title').textContent = photo.title;
    document.getElementById('lightbox-location').textContent = photo.location || photo.summary;
    document.getElementById('lightbox-camera').textContent =
      (photo.camera || '') + (photo.lens ? ' • ' + photo.lens : '');
    document.getElementById('lightbox-exif').textContent = photo.exif || '';

    var igBtn = document.getElementById('lightbox-ig-link');
    if (igBtn) {
      if (photo.instagramUrl) {
        igBtn.href = photo.instagramUrl;
        igBtn.hidden = false;
      } else {
        igBtn.hidden = true;
      }
    }
  }

  function stepLightbox(delta) {
    if (!state.lightboxPhotos.length) return;
    state.lightboxIndex =
      (state.lightboxIndex + delta + state.lightboxPhotos.length) % state.lightboxPhotos.length;
    updateLightboxSlide();
  }

  function closePhotoLightbox() {
    var lightbox = document.getElementById('photo-lightbox');
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(function () {
      lightbox.hidden = true;
    }, 240);
  }

  function setupModals() {
    var cvModal = document.getElementById('cv-modal');
    document.getElementById('cv-modal-close').addEventListener('click', closeCvModal);
    document.getElementById('cv-modal-demo').addEventListener('click', closeCvModal);
    cvModal.addEventListener('click', function (e) {
      if (e.target === cvModal) closeCvModal();
    });

    var lightbox = document.getElementById('photo-lightbox');
    document.getElementById('lightbox-close').addEventListener('click', closePhotoLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', function () {
      stepLightbox(-1);
    });
    document.getElementById('lightbox-next').addEventListener('click', function () {
      stepLightbox(1);
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closePhotoLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeCvModal();
        closePhotoLightbox();
        closeMobileDrawer();
      } else if (!lightbox.hidden) {
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
      }
    });
  }

  /* --------------------------------------------------------------------------
     TYPING EFFECT, SCROLL REVEAL & ANIMATED COUNTERS
     -------------------------------------------------------------------------- */
  function startTypingAnimation() {
    var targetEl = document.getElementById('typing-role');
    var roles = (DATA.profile && DATA.profile.roles) || ['COMPUTER VISION ENGINEER'];
    if (!targetEl || roles.length === 0) return;

    var reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      targetEl.textContent = roles[0];
      return;
    }

    var roleIdx = 0;
    var charIdx = roles[0].length;
    var isDeleting = true;

    function tick() {
      var currentRole = roles[roleIdx];
      if (isDeleting) {
        charIdx--;
        targetEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx <= 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 360);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIdx++;
        targetEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx >= currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 68);
      }
    }

    setTimeout(tick, 1050);
  }

  function setupPortraitDetectionToggle() {
    var stage = document.querySelector('.portrait-stage');
    if (!stage) return;

    stage.addEventListener('click', function () {
      stage.classList.toggle('is-detected');
    });
  }

  function animateCounter(elNode) {
    var target = parseInt(elNode.getAttribute('data-target') || '0', 10);
    var suffix = elNode.getAttribute('data-suffix') || '';
    var duration = 1200;
    var startTime = performance.now();

    function frame(now) {
      var elapsed = now - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(target * eased);
      elNode.textContent = String(value) + suffix;
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  function observeRevealElements(nodes) {
    if (!nodes || !nodes.length) return;
    if (!state.revealObserver) {
      nodes.forEach(function (n) {
        n.classList.add('visible');
      });
      return;
    }
    nodes.forEach(function (elItem) {
      state.revealObserver.observe(elItem);
    });
  }

  function setupScrollObservers() {
    var reveals = document.querySelectorAll('.reveal');
    var counters = document.querySelectorAll('.stat-number');

    if (!('IntersectionObserver' in window)) {
      reveals.forEach(function (r) {
        r.classList.add('visible');
      });
      counters.forEach(function (c) {
        c.textContent = (c.getAttribute('data-target') || '0') + (c.getAttribute('data-suffix') || '');
      });
      return;
    }

    state.revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observeRevealElements(reveals);

    var statObs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach(function (c) {
      statObs.observe(c);
    });
  }

  /* --------------------------------------------------------------------------
     NAVIGATION, MOBILE DRAWER & SCROLL SPY
     -------------------------------------------------------------------------- */
  function openMobileDrawer() {
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var menuBtn = document.getElementById('mobile-menu-btn');
    if (!drawer || !backdrop) return;

    drawer.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(function () {
      drawer.classList.add('open');
      backdrop.classList.add('open');
    });
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
  }

  function closeMobileDrawer() {
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var menuBtn = document.getElementById('mobile-menu-btn');
    if (!drawer || drawer.hidden) return;

    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
    setTimeout(function () {
      drawer.hidden = true;
      backdrop.hidden = true;
    }, 280);
  }

  function setupNavigation() {
    var header = document.getElementById('site-header');
    var menuBtn = document.getElementById('mobile-menu-btn');
    var closeBtn = document.getElementById('mobile-close-btn');
    var backdrop = document.getElementById('drawer-backdrop');

    if (menuBtn) menuBtn.addEventListener('click', openMobileDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
    if (backdrop) backdrop.addEventListener('click', closeMobileDrawer);

    document.querySelectorAll('.drawer-link, .drawer-cta').forEach(function (link) {
      link.addEventListener('click', closeMobileDrawer);
    });

    var navLinks = document.querySelectorAll('.desktop-nav .nav-link');
    var sectionIds = ['home', 'about', 'services', 'skills', 'portfolio', 'contact'];

    window.addEventListener(
      'scroll',
      function () {
        if (header) {
          header.classList.toggle('scrolled', window.scrollY > 24);
        }

        var current = 'home';
        sectionIds.forEach(function (id) {
          var sec = document.getElementById(id);
          if (sec && window.scrollY >= sec.offsetTop - 130) {
            current = id;
          }
        });

        navLinks.forEach(function (link) {
          var href = link.getAttribute('href');
          link.classList.toggle('active', href === '#' + current);
        });
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     CONTACT FORM (Web3Forms API) & DYNAMIC WHATSAPP HANDLER
     -------------------------------------------------------------------------- */
  var WEB3FORMS_ACCESS_KEY = '70446d05-82c4-4c3a-9fbc-682c5b13ab38';

  function buildWhatsAppMessage() {
    var nameEl = document.getElementById('contact-name');
    var emailEl = document.getElementById('contact-email');
    var topicEl = document.getElementById('contact-topic');
    var messageEl = document.getElementById('contact-message');

    var nameVal = nameEl ? String(nameEl.value || '').trim() : '';
    var emailVal = emailEl ? String(emailEl.value || '').trim() : '';
    var topicVal = topicEl ? String(topicEl.value || '').trim() : '';
    var messageVal = messageEl ? String(messageEl.value || '').trim() : '';

    if (!nameVal && !emailVal && !messageVal) {
      return 'Halo Wisnu WS, saya melihat portofolio Anda dan ingin berdiskusi mengenai proyek.';
    }

    var lines = ['Halo Wisnu WS, saya ingin berdiskusi mengenai proyek berikut:'];
    if (nameVal) lines.push('• Nama: ' + nameVal);
    if (emailVal) lines.push('• Email: ' + emailVal);
    if (topicVal) lines.push('• Kategori Proyek: ' + topicVal);
    if (messageVal) lines.push('• Pesan: ' + messageVal);

    return lines.join('\n');
  }

  function setupContactForm() {
    var form = document.getElementById('contact-form');
    var submitBtn = document.getElementById('submit-contact-btn');
    var waBtn = document.getElementById('whatsapp-quick-btn');

    if (waBtn) {
      waBtn.addEventListener('click', function () {
        var waNumber =
          (DATA.profile && DATA.profile.contact && DATA.profile.contact.whatsappNumber) ||
          '6289674120606';
        var cleanNumber = String(waNumber).replace(/[^\d]/g, '') || '6289674120606';
        var text = encodeURIComponent(buildWhatsAppMessage());
        window.open('https://wa.me/' + cleanNumber + '?text=' + text, '_blank', 'noopener,noreferrer');
      });
    }

    if (!form || !submitBtn) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameVal = String(document.getElementById('contact-name').value || '').trim();
      var emailVal = String(document.getElementById('contact-email').value || '').trim();
      var topicVal = String(document.getElementById('contact-topic').value || '').trim();
      var messageVal = String(document.getElementById('contact-message').value || '').trim();
      var keyInput = document.getElementById('web3forms-access-key');
      var inputKeyVal = keyInput ? String(keyInput.value || '').trim() : '';
      var accessKey =
        WEB3FORMS_ACCESS_KEY !== 'YOUR_ACCESS_KEY_HERE'
          ? WEB3FORMS_ACCESS_KEY
          : inputKeyVal || 'YOUR_ACCESS_KEY_HERE';

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        showToast('Mohon isi nama Anda (minimal 2 karakter).', 'error');
        return;
      }
      if (!emailRegex.test(emailVal)) {
        showToast('Mohon masukkan alamat email yang valid.', 'error');
        return;
      }
      if (messageVal.length < 10) {
        showToast('Mohon tulis pesan singkat Anda (minimal 10 karakter).', 'error');
        return;
      }

      if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
        showToast(
          'Access Key Web3Forms belum diisi (masih YOUR_ACCESS_KEY_HERE). Silakan isi key dari web3forms.com atau gunakan Chat via WhatsApp.',
          'error'
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      var labelSpan = submitBtn.querySelector('span');
      var originalLabel = labelSpan ? labelSpan.textContent : 'KIRIM PESAN';
      if (labelSpan) labelSpan.textContent = 'MENGIRIM...';

      var targetEmail =
        (DATA.profile && DATA.profile.contact && DATA.profile.contact.email) ||
        'wijayanto.wsn@gmail.com';

      var payload = {
        access_key: accessKey,
        subject: '[' + topicVal + '] Pesan Baru dari ' + nameVal,
        from_name: 'Wisnu WS Portfolio',
        to_email: targetEmail,
        replyto: emailVal,
        name: nameVal,
        email: emailVal,
        project_category: topicVal,
        message: messageVal
      };

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && result.data && result.data.success) {
            showToast(
              'Pesan berhasil terkirim ke ' + targetEmail + '! Terima kasih telah menghubungi Wisnu WS.',
              'success'
            );
            form.reset();
          } else {
            var errMsg =
              (result.data && result.data.message) ||
              'Gagal mengirim pesan via Web3Forms. Silakan coba lagi atau chat via WhatsApp.';
            showToast(errMsg, 'error');
          }
        })
        .catch(function () {
          showToast(
            'Koneksi terputus saat mengirim pesan. Silakan periksa internet Anda atau gunakan Chat via WhatsApp.',
            'error'
          );
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-loading');
          if (labelSpan) labelSpan.textContent = originalLabel;
        });
    });
  }

  /* --------------------------------------------------------------------------
     OPTICAL RETICLE CURSOR & AMBIENT SPOTLIGHT (Desktop Fine Pointer Only)
     -------------------------------------------------------------------------- */
  function setupCustomCursor() {
    var cursorRoot = document.getElementById('custom-cursor');
    var spotlight = document.getElementById('cursor-spotlight');
    if (!cursorRoot || !spotlight || !window.matchMedia) return;

    var hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasFinePointer || prefersReduced) return;

    var dot = cursorRoot.querySelector('.cursor-dot');
    var ring = cursorRoot.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    document.body.classList.add('has-custom-cursor');

    var mouseX = -100;
    var mouseY = -100;
    var ringX = -100;
    var ringY = -100;
    var spotX = -100;
    var spotY = -100;
    var rafId = null;
    var isVisible = false;

    function updateHoverState(target) {
      if (!target || typeof target.closest !== 'function') return;

      var isTextField = Boolean(target.closest('input, textarea, select'));
      cursorRoot.classList.toggle('is-text-input', isTextField);

      var isFocusTarget = Boolean(target.closest('.portrait-stage, .portfolio-card'));
      var isInteractive =
        !isFocusTarget &&
        Boolean(target.closest('a, button, .filter-tab, .social-btn, .skill-chip, .service-card'));

      cursorRoot.classList.toggle('is-focus-target', isFocusTarget);
      cursorRoot.classList.toggle('is-interactive', isInteractive);
    }

    function renderLoop() {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      spotX += (mouseX - spotX) * 0.1;
      spotY += (mouseY - spotY) * 0.1;

      dot.style.transform = 'translate3d(' + mouseX + 'px, ' + mouseY + 'px, 0)';
      ring.style.transform = 'translate3d(' + ringX.toFixed(2) + 'px, ' + ringY.toFixed(2) + 'px, 0)';
      spotlight.style.transform =
        'translate3d(' + spotX.toFixed(2) + 'px, ' + spotY.toFixed(2) + 'px, 0)';

      if (Math.abs(mouseX - ringX) > 0.15 || Math.abs(mouseY - ringY) > 0.15 || Math.abs(mouseX - spotX) > 0.2) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        rafId = null;
      }
    }

    function scheduleLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(renderLoop);
      }
    }

    document.addEventListener(
      'mousemove',
      function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isVisible) {
          ringX = mouseX;
          ringY = mouseY;
          spotX = mouseX;
          spotY = mouseY;
          isVisible = true;
          cursorRoot.classList.add('is-visible');
          spotlight.classList.add('is-visible');
        }
        updateHoverState(e.target);
        scheduleLoop();
      },
      { passive: true }
    );

    document.addEventListener('mousedown', function () {
      cursorRoot.classList.add('is-clicking');
    });

    document.addEventListener('mouseup', function () {
      cursorRoot.classList.remove('is-clicking');
    });

    document.addEventListener('mouseleave', function () {
      isVisible = false;
      cursorRoot.classList.remove('is-visible', 'is-clicking', 'is-interactive', 'is-focus-target');
      spotlight.classList.remove('is-visible');
    });
  }

  /* --------------------------------------------------------------------------
     INITIALIZE APPLICATION
     -------------------------------------------------------------------------- */
  function init() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    renderProfile();
    renderServices();
    renderSkills();
    updateFilterCounts();
    renderPortfolio('all');
    renderStats();
    renderGearHighlights();

    setupPortfolioInteractions();
    setupModals();
    setupNavigation();
    setupContactForm();
    setupPortraitDetectionToggle();
    setupScrollObservers();
    setupCustomCursor();
    startTypingAnimation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
