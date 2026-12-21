// Fixed progressive blur along the bottom of the viewport.
// Each layer blurs harder than the previous one and is masked to a band that sits lower down, so the blur ramps
// up toward the bottom edge. Three layers, not six: every layer is re-blurred on each frame while the page
// scrolls, and six made scrolling stutter (Dec 2026). Three look almost the same at a fraction of the cost.
const layers = [1, 4, 12];
const bands = layers.length + 2;

export function ProgressiveBlur() {
  return (
    <div className="progressive-blur" aria-hidden="true">
      {layers.map((blur, i) => {
        // Band i fades in over [i, i+1] fifths and stays solid until the band end (i+3 fifths).
        const start = (i / bands) * 100;
        const solid = ((i + 1) / bands) * 100;
        const end = Math.min(100, ((i + 3) / bands) * 100);
        const mask = `linear-gradient(to bottom, transparent ${start}%, #000 ${solid}%, #000 ${end}%, ${
          end < 100 ? `transparent ${Math.min(100, end + 100 / bands)}%` : "#000 100%"
        })`;
        return (
          <div
            key={blur}
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
    </div>
  );
}
