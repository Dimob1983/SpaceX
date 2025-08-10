export default function LoaderBars() {
    return (
      <svg
        width="60"
        height="40"
        viewBox="0 0 60 40"
        xmlns="http://www.w3.org/2000/svg"
        fill="#2c3e50"
        role="img"
        aria-label="Loading bars"
      >
        {[...Array(5)].map((_, i) => (
          <rect
            key={i}
            x={i * 12 + 2}
            y="10"
            width="8"
            height={10 + i * 5}
            rx="2"
            ry="2"
            style={{
              animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
              transformOrigin: "center bottom",
            }}
          />
        ))}
        <style>
          {`
            @keyframes pulse {
              0%, 100% {
                opacity: 1;
                transform: scaleY(1);
              }
              50% {
                opacity: 0.3;
                transform: scaleY(0.5);
              }
            }
          `}
        </style>
      </svg>
    );
  }
  