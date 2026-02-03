import React from 'react';
import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

export default function DancingCat({ isPlaying, speed, danceStyle }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  };

  return (
    <div className="dancing-cat-wrapper">
      {/* 그림자 */}
      <div
        className={`cat-shadow dance-shadow-${danceStyle}`}
        style={{
          animationPlayState: isPlaying ? 'running' : 'paused',
          animationDuration: `${2 / speed}s`,
        }}
      />

      {/* 고양이 본체 */}
      <div
        className={`dancing-cat dance-${danceStyle}`}
        style={animationStyle}
      >
        <img src={catSvg} alt="춤추는 고양이" className="cat-image" />
      </div>

      {/* 음표 파티클 */}
      {isPlaying && (
        <div className="music-notes">
          {['♪', '♫', '♬', '♩', '♪', '♫'].map((note, i) => (
            <span
              key={i}
              className="music-note"
              style={{
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${1.5 + i * 0.2}s`,
                left: `${10 + i * 14}%`,
              }}
            >
              {note}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
