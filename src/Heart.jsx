const PATH =
  "M50 88C22 68 6 52 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 20-16 36-44 56Z";

// One heart whose fill level drops as lives are lost.
export default function Heart({ lives, maxLives }) {
  const health = lives / maxLives;
  const top = 8; // top and height of the heart shape inside the viewBox
  const height = 80;

  return (
    <div className="health" role="img" aria-label={`${lives} of ${maxLives} lives left`}>
      <svg viewBox="0 0 100 96" width="40" height="40" aria-hidden="true">
        <defs>
          <clipPath id="heart-clip">
            <path d={PATH} />
          </clipPath>
        </defs>
        <g clipPath="url(#heart-clip)">
          <rect width="100" height="96" className="heart-empty" />
          <rect
            className="heart-fill"
            width="100"
            height={height}
            y={top}
            style={{ transform: `translateY(${(1 - health) * height}px)` }}
          />
        </g>
        <path d={PATH} className="heart-outline" />
      </svg>
      <span>
        {lives} / {maxLives} lives
      </span>
    </div>
  );
}
