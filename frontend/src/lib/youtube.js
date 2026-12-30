const PLAYER_SCRIPT = "https://www.youtube.com/iframe_api";

let loading = null;

/** Loads the player of YouTube once. A failed attempt can be repeated. */
export const loadYouTube = () => {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (loading) return loading;

  loading = new Promise((resolve, reject) => {
    const script = document.createElement("script");

    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    script.src = PLAYER_SCRIPT;
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new Error("YouTube could not be reached."));
    };
    document.head.appendChild(script);
  });

  return loading;
};

/** The 11 characters that YouTube uses for a video. */
export const isYouTubeId = (id) => /^[A-Za-z0-9_-]{11}$/.test(id || "");
