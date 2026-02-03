import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import useAnimation from './hooks/useAnimation';

export default function App() {
  const { isPlaying, speed, danceStyle, togglePlay, changeSpeed, changeDanceStyle } = useAnimation();

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} speed={speed} danceStyle={danceStyle} />
      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        danceStyle={danceStyle}
        togglePlay={togglePlay}
        changeSpeed={changeSpeed}
        changeDanceStyle={changeDanceStyle}
      />
    </Layout>
  );
}
