import React from 'react';

export default function BackgroundLayer() {
  return (
    <div id="pathfolio-bg-container" className="pathfolio-bg-container">
      <video
        id="pathfolio-live-wallpaper"
        className="pathfolio-live-wallpaper"
        autoPlay
        loop
        muted
        playsInline
        style={{ display: 'none' }}
      />
      <div id="pathfolio-custom-bg" className="pathfolio-custom-bg" />
      <div id="pathfolio-bg-overlay" className="pathfolio-bg-overlay" />
    </div>
  );
}
