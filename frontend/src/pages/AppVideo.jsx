import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Logo from "../components/Logo";
import { isYouTubeId, loadYouTube } from "../lib/youtube";

const MESSAGES = {
  ended: {
    title: "The video has ended",
    text: "You can close this tab and go back to your session.",
    again: "Watch again",
  },
  offline: {
    title: "The video could not be loaded",
    text: "Please check your internet connection.",
    again: "Try again",
  },
  unavailable: {
    title: "This video cannot be played",
    text: "You can close this tab and continue your session without it.",
    again: "Try again",
  },
};

// Nothing may cover the player, and YouTube asks for at least 200 pixels.
const frameStyle = {
  width: "min(100%, max(356px, calc((100vh - 190px) * 16 / 9)))",
  minHeight: "200px",
};

const Player = ({ id, onStop }) => {
  const box = useRef(null);

  useEffect(() => {
    let isActive = true;
    let player = null;
    const container = box.current;

    loadYouTube().then(
      (YT) => {
        if (!isActive) return;
        // YouTube replaces this element, so React must not know it.
        const target = document.createElement("div");
        container.appendChild(target);
        player = new YT.Player(target, {
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          videoId: id,
          playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
          events: {
            // Before YouTube suggests other videos.
            onStateChange: ({ data }) => {
              if (isActive && data === YT.PlayerState.ENDED) onStop("ended");
            },
            onError: () => {
              if (isActive) onStop("unavailable");
            },
          },
        });
      },
      () => {
        if (isActive) onStop("offline");
      },
    );

    return () => {
      isActive = false;
      player?.destroy?.();
      container.replaceChildren();
    };
  }, [id, onStop]);

  return <div ref={box} className="h-full w-full" />;
};

/** Shows one video for the app, without the other videos around it on YouTube. */
const AppVideo = () => {
  const { id } = useParams();
  const [stopped, setStopped] = useState(null);
  const isVideo = isYouTubeId(id);
  const message = MESSAGES[isVideo ? stopped : "unavailable"];

  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.createElement("meta");

    document.title = "Session video | ArtNovaX";
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center gap-4 px-4 py-4">
      <Logo />

      <h1 className="sr-only">Session video</h1>

      {message ? (
        <div role="status" className="my-auto max-w-md text-center">
          <h2 className="font-serif text-2xl text-burgundy">{message.title}</h2>
          <p className="mt-3 text-ink/80">{message.text}</p>
          {isVideo && (
            <button
              type="button"
              onClick={() => setStopped(null)}
              className="mt-6 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark"
            >
              {message.again}
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="aspect-video overflow-hidden bg-black" style={frameStyle}>
            <Player id={id} onStop={setStopped} />
          </div>
          <p className="max-w-xl text-center text-sm text-ink/80">
            To paint along on Windows, place this window beside ArtNovaX: hold the
            Windows key and press the left or right arrow.
          </p>
        </>
      )}
    </main>
  );
};

export default AppVideo;
