function Stacks() {
  return (
    <>
      {[2, 1, 0].map((i) => (
        <g
          key={i}
          className={"part layer" + i}
          transform={"translate(120 " + (39 + i * 28) + ")"}
        >
          <path d="M-65 0v7L0 36 65 7V0" fill="#30382a" stroke="currentColor" />
          <path
            d="M-65 0 0-29 65 0 0 29Z"
            stroke="currentColor"
            fill={i ? "#222920" : "currentColor"}
          />
          {!i && (
            <path
              d="M-15 -6 -25 0 -15 6 M15 -6 25 0 15 6 M6 -10 -6 10"
              stroke="#141710"
              strokeWidth="3"
            />
          )}
        </g>
      ))}
    </>
  );
}
function Search() {
  return (
    <>
      {[-1, 1, 0].map((i) => (
        <g
          key={i}
          transform={
            "translate(" + (111 + i * 32) + " 68) rotate(" + i * 16 + ")"
          }
          className={"part layer" + (1 + i)}
        >
          <rect
            x="-33"
            y="-43"
            width="66"
            height="86"
            rx="5"
            fill="#1e241b"
            stroke="currentColor"
          />
          <path
            d="M-21 -26H7M-21 -13H21M-21 -5H21M-21 3H14M-21 11H6"
            stroke="currentColor"
            strokeWidth="3"
          />
        </g>
      ))}
      <g className="part lens" stroke="currentColor" strokeWidth="7">
        <circle cx="146" cy="84" r="23" fill="#1e241bd9" />
        <path d="M163 101l20 20" />
      </g>
    </>
  );
}
function Cloud() {
  return (
    <>
      <g className="part layer0">
        <path
          d="M77 81a21 21 0 1 1 3-42A39 39 0 0 1 154 43 21 21 0 1 1 159 81Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#242b1d"
        />
        <path
          d="M117 71V32m-16 16 16-16 16 16"
          stroke="currentColor"
          strokeWidth="5"
        />
      </g>
      <path
        d="M117 84V106M117 93H64V106M117 93H170V106"
        stroke="currentColor"
        strokeDasharray="3 3"
      />
      {[64, 117, 170].map((x) => (
        <rect
          key={x}
          x={x - 17}
          y="106"
          width="34"
          height="15"
          rx="4"
          fill="currentColor"
        />
      ))}
    </>
  );
}
function Agents() {
  return (
    <g transform="translate(120 69)">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={"rotate(" + i * 45 + ")"}>
          <path d="M0 -19V-48" stroke="currentColor" strokeDasharray="3 3" />
          <circle
            cy="-50"
            r="7"
            fill="#20261b"
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>
      ))}
      <circle r="20" fill="currentColor" />
      <path
        d="M-9 0H9M0-9V9M-6-6 6 6M-6 6 6-6"
        stroke="#171913"
        strokeWidth="3"
      />
    </g>
  );
}
export function Art({ index }: { index: number }) {
  const Drawing = [Stacks, Search, Cloud, Agents][index];
  return (
    <div className={"print print" + index} aria-hidden="true">
      <svg
        viewBox="0 0 240 138"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <Drawing />
      </svg>
    </div>
  );
}
