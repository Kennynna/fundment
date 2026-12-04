const paths = {
  project: "M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8M8 16h5",
  foundation: "m3 8 9-5 9 5-9 5-9-5Zm0 0v8l9 5 9-5V8M12 13v8M3 12l9 5 9-5",
  drainage: "M12 3C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-12ZM8 15a4 4 0 0 0 4 4",
  standards: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6",
  approach: "m4 16 12-12 5 5L9 21H4v-5Zm9-9 5 5M6 14l2 2M9 11l2 2",
  calculator: "M6 3h12v18H6zM9 7h6M9 11h1m4 0h1m-6 3h1m4 0h1m-6 3h1m4 0h1",
  layers: "m3 7 9-4 9 4-9 4-9-4Zm0 5 9 4 9-4M3 17l9 4 9-4",
} as const;

export function TopicIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
    >
      <path d={paths[name]} />
    </svg>
  );
}
