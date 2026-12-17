import { useLayoutEffect, useRef } from "react";

export const snapTrackClassName =
  "flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

// The index comes only from scroll position and navigation only scrolls the track,
// so state and scroll never trigger each other
export function useSnapTrack(
  count: number,
  onIndexChange: (index: number) => void,
  start = 0
) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = ref.current;
    if (track) track.scrollLeft = start * track.clientWidth;
  }, [start]);

  const onScroll = () => {
    const track = ref.current;
    if (!track) return;
    onIndexChange(Math.round(track.scrollLeft / track.clientWidth));
  };

  const go = (index: number, smooth = true) => {
    const track = ref.current;
    if (!track) return;
    const target = (index + count) % count;
    track.scrollTo({
      left: target * track.clientWidth,
      behavior:
        smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "instant",
    });
    return target;
  };

  return { ref, onScroll, go };
}
