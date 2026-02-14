import React from 'react';

const ProductImage = ({ 
  src, 
  alt, 
  className = "", 
  containerClassName = "",
  normalScale = 1.05,
  hoverScale = 1.10,
  transitionDuration = 500
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const handleImageError = () => {
    console.error(`Failed to load image: ${src}`);
    setImageError(true);
  };

  const handleImageLoad = () => {
    console.log(`Successfully loaded image: ${src}`);
    setImageLoaded(true);
  };

  if (imageError) {
    return (
      <div 
        className={`
          relative w-full bg-gray-100 overflow-hidden flex items-center justify-center
          ${containerClassName}
        `}
        style={{ height: '420px' }}
      >
        <div style={{ textAlign: 'center', color: '#666' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <div>Image not available</div>
          <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>{alt}</div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`
        relative w-full bg-white overflow-hidden
        ${containerClassName}
      `}
      style={{ height: '420px' }}
    >
      {/* Fixed inner frame for consistent alignment */}
      <div 
        className="flex items-center justify-center"
        style={{ 
          width: '220px', 
          height: '320px',
          margin: '0 auto',
          position: 'relative'
        }}
      >
        <img
          src={src}
          alt={alt}
          className={`
            object-contain
            transition-transform ease-out
            will-change-transform
            ${className}
          `}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            transform: `scale(${normalScale})`,
            transitionDuration: `${transitionDuration}ms`,
            transformOrigin: 'center center',
            opacity: imageLoaded ? 1 : 0,
            transition: `opacity 0.3s ease, transform ${transitionDuration}ms ease-out`,
          }}
          onError={handleImageError}
          onLoad={handleImageLoad}
          onMouseEnter={(e) => {
            e.target.style.transform = `scale(${hoverScale})`;
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = `scale(${normalScale})`;
          }}
        />
      </div>
    </div>
  );
};

export default ProductImage;
