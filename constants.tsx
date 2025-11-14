import React from 'react';

const iconProps = {
  width: "22",
  height: "22",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round" as "round",
  strokeLinejoin: "round" as "round",
};

export const ICONS = {
  logo: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#6B4DE6"></path><path d="M2 17L12 22L22 17L12 12L2 17Z" fill="#896BFF"></path><path d="M2 7L12 12L22 7L12 2L2 7Z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M2 17L12 22L22 17L12 12L2 17Z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M2 7V17" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M22 7V17" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 12V22" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>,

  // Header Icons
  templates: <svg {...iconProps} width="18" height="18"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  editor: <svg {...iconProps} width="18" height="18"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="12"/><polyline points="22 8.5 12 12 2 8.5"/><polyline points="17 10.25 12 13.5 7 10.25"/></svg>,
  ai: <svg {...iconProps} width="18" height="18"><path d="M12 3L9.5 8.5L4 11L9.5 13.5L12 19L14.5 13.5L20 11L14.5 8.5L12 3z"/></svg>,
  pricing: <svg {...iconProps} width="18" height="18"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  
  // Editor - Left Toolbar
  textTool: <svg {...iconProps}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>,
  shapes: <svg {...iconProps}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>,
  frames: <svg {...iconProps}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  icons: <svg {...iconProps}><path d="m12 2-2.35 7.16a.39.39 0 0 1-.33.33L2 12l7.16 2.35a.39.39 0 0 1 .33.33L12 22l2.35-7.16a.39.39 0 0 1 .33-.33L22 12l-7.16-2.35a.39.39 0 0 1-.33-.33Z"/></svg>,
  illustrations: <svg {...iconProps}><path d="M20.28 20.28a2 2 0 1 0-2.57-2.57l-1.42 1.42a2 2 0 0 0 0 2.83l-2.83 2.83a2 2 0 0 0-2.83 0l-1.42-1.42a2 2 0 1 0-2.57 2.57l1.42-1.42a2 2 0 0 0 2.83 0l2.83-2.83a2 2 0 0 0 0-2.83zM12 12l1.42-1.42a2 2 0 1 0-2.57-2.57L9.43 9.43a2 2 0 0 0 0 2.83L6.6 15.1a2 2 0 0 0-2.83 0L2.34 13.66a2 2 0 1 0-2.57 2.57l1.42-1.42a2 2 0 0 0 2.83 0l2.83-2.83a2 2 0 0 0 0-2.83z"/></svg>,
  uploads: <svg {...iconProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  
  // Editor - Top Bar
  aiMagic: <svg {...iconProps} width="18" height="18"><path d="M9.9 2.1c.2-.5.9-.5 1.1 0l1.2 3.5c.1.3.4.5.7.5h3.7c.5 0 .7.6.3 1l-3 2.2c-.3.2-.4.6-.3.9l1.2 3.5c.2.5-.4 1-.8.7l-3-2.2c-.3-.2-.7-.2-1 0l-3 2.2c-.5.3-1-.2-.8-.7l1.2-3.5c.1-.3 0-.7-.3-.9l-3-2.2c-.4-.3-.2-1 .3-1h3.7c.3 0 .6-.2.7-.5l1.2-3.5z"/></svg>,
  undo: <svg {...iconProps} width="18" height="18"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>,
  redo: <svg {...iconProps} width="18" height="18"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 0 9 9 9 9 0 0 0 6-2.3L21 13"/></svg>,
  
  // Fix: Add missing icons for Dashboard.tsx
  // Dashboard Icons
  cursor: <svg {...iconProps}><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="M13 13l6 6"/></svg>,
  text: <svg {...iconProps}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>,
  button: <svg {...iconProps}><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M7 12h10" /></svg>,
  image: <svg {...iconProps}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  layout: <svg {...iconProps}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
  send: <svg {...iconProps}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  zoomOut: <svg {...iconProps}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
  zoomIn: <svg {...iconProps}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
  grid: <svg {...iconProps}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>,
};
