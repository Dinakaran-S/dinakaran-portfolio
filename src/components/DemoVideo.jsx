import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

// A screenshot that turns into a short narrated video when you scroll to it.
// It starts silent (browsers block sound until you click); the sound button turns the narration on.
// video: a file in public/videos/. title: the name of the project.
// children: the screenshot. It stays visible until the video is ready.
function DemoVideo({ video, title, children }) {
  const videoRef = useRef(null);
  const stopped = useRef(false); // true once the visitor pressed pause
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    // Some people ask their device for less movement. They can still press play.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const element = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        else if (!stopped.current) element.play().catch(() => {});
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    stopped.current = playing;
    if (playing) videoRef.current.pause();
    else videoRef.current.play().catch(() => {});
  }

  function toggleSound() {
    const next = !muted;
    videoRef.current.muted = next;
    setMuted(next);
    // Turning sound on is a click, so the browser lets the video play with sound.
    if (!next) videoRef.current.play().catch(() => {});
  }

  return (
    <div className="demo-video">
      {children}
      <video
        ref={videoRef}
        src={`/videos/${video}`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={(event) => {
          event.target.classList.add("started");
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
      />
      <button
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} the ${title} video`}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <button
        className="sound"
        onClick={toggleSound}
        aria-label={`${muted ? "Turn on" : "Turn off"} the narration for the ${title} video`}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </div>
  );
}

export default DemoVideo;
