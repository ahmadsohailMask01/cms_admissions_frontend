import React, { useState, useRef, useEffect } from 'react';

const ZoomableImage = ({ src, alt = 'Zoomable Image' }) => {
  const imgRef = useRef(null);
  const [scale, setScale] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setImgSize({ width: img.naturalWidth, height: img.naturalHeight });
    } else if (img) {
      img.onload = () => {
        setImgSize({ width: img.naturalWidth, height: img.naturalHeight });
      };
    }
  }, []);

  const handleMouseDown = (e) => {
    setDragging(true);
    setOrigin({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPosition({ x: e.clientX - origin.x, y: e.clientY - origin.y });
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.2, 5));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 1));
  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        width: '100%',
        height: '100vh',
        backgroundColor: '#ccc',
        overflow: 'hidden',
        position: 'relative',
        cursor: dragging ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
    >
      {/* Zoom Buttons */}
      <div style={buttonWrapperStyle}>
        <button onClick={zoomIn} style={zoomButtonStyle}>+</button>
        <button onClick={zoomOut} style={zoomButtonStyle}>−</button>
        <button onClick={resetZoom} style={zoomButtonStyle}>⟳</button>
      </div>

      {/* Actual Size Image */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        draggable={false}
        style={{
          width: imgSize.width,
          height: imgSize.height,
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          transformOrigin: 'top left',
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

const buttonWrapperStyle = {
  position: 'absolute',
  top: 10,
  right: 10,
  zIndex: 10,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
};

const zoomButtonStyle = {
  padding: '8px 12px',
  fontSize: '18px',
  backgroundColor: '#444',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

export default ZoomableImage;
