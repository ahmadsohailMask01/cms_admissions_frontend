import React from 'react';

const ProgressBar = ({ percentage }) => {
  // Determine the color based on the percentage
  const barColor = percentage === 100 ? '#00b400' : '#28166F';

  return (
    <div className="progress-container" style={styles.container}>
      {/* Text is now outside the progress bar to always be visible */}
      <span className="progress-text" style={styles.text}>{`${percentage}%`}</span>
      <div
        className="progress-bar"
        style={{
          ...styles.progressBar,
          width: `${percentage}%`,
          backgroundColor: barColor,
        }}
      ></div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: '5px',
    overflow: 'hidden',
    height: '30px',
    margin: '10px 0',
    position: 'relative', // Make it relative for absolute positioning of text
  },
  progressBar: {
    height: '100%',
    borderRadius: '5px',
    transition: 'width 0.3s ease',
  },
  text: {
    position: 'absolute', // Center the text inside the container
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#fff',
    zIndex: 1, // Make sure the text is above the progress bar
  },
};

export default ProgressBar;
