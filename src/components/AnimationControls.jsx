import React from 'react';
import './AnimationControls.css';

const DANCE_STYLES = [
  { id: 'default', label: '기본 댄스', emoji: '💃' },
  { id: 'bounce', label: '바운스', emoji: '🏀' },
  { id: 'spin', label: '회전', emoji: '🌀' },
  { id: 'wave', label: '웨이브', emoji: '🌊' },
];

const SPEEDS = [
  { value: 0.5, label: '느린' },
  { value: 1, label: '보통' },
  { value: 1.5, label: '빠른' },
  { value: 2, label: '초고속' },
];

export default function AnimationControls({ isPlaying, speed, danceStyle, togglePlay, changeSpeed, changeDanceStyle }) {
  return (
    <div className="controls">
      {/* 시작/정지 버튼 */}
      <button
        className={`btn-play ${isPlaying ? 'playing' : 'paused'}`}
        onClick={togglePlay}
        aria-label={isPlaying ? '일시정지' : '재생'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '일시정지' : '재생'}</span>
      </button>

      {/* 댄스 스타일 선택 */}
      <div className="control-group">
        <label className="control-label">댄스 스타일</label>
        <div className="style-buttons">
          {DANCE_STYLES.map(style => (
            <button
              key={style.id}
              className={`btn-style ${danceStyle === style.id ? 'active' : ''}`}
              onClick={() => changeDanceStyle(style.id)}
            >
              <span>{style.emoji}</span>
              <span>{style.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 속도 조절 */}
      <div className="control-group">
        <label className="control-label">속도 조절</label>
        <div className="speed-buttons">
          {SPEEDS.map(s => (
            <button
              key={s.value}
              className={`btn-speed ${speed === s.value ? 'active' : ''}`}
              onClick={() => changeSpeed(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
