import "./kohles-mark.scss";

export interface KohlesMarkProps {
  cloud?: boolean;
  width?: number;
}

/** Kohles identity mark used in the application header. */
export function KohlesMark({ cloud = false, width = 24 }: KohlesMarkProps) {
  const height = Math.round(width * 1.08);

  return (
    <span className="kohles-brand">
      <svg
        className={`kohles-mark${cloud ? " kohles-mark--cloud" : ""}`}
        width={width}
        height={height}
        viewBox="0 0 48 52"
        role="img"
        aria-label="Kohles"
      >
        <path
          d="M8 5h10v17L34 5h12L28 24l19 23H34L18 27v20H8V5Z"
          fill="currentColor"
        />
        <path d="M8 47h39v-5H8z" fill="#e59a24" />
      </svg>
      <span className="kohles-brand__name">Kohles</span>
    </span>
  );
}
