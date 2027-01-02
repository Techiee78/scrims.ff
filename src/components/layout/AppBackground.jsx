export default function AppBackground() {
  // Ambient blobs as one static radial-gradient layer. (Previously three
  // huge `blur-[132px]` filter divs — a filter repaint of a 30rem layer
  // behind glass surfaces is a recurring frame cost on phones.)
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="app-ambient-base absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(30rem 30rem at calc(100% + 7rem) -11rem, hsl(var(--primary) / 0.20), transparent 70%), radial-gradient(27rem 27rem at -8rem calc(100% + 9rem), hsl(var(--accent) / 0.16), transparent 70%), radial-gradient(22rem 22rem at 52% 34%, rgb(217 70 239 / 0.07), transparent 70%)',
        }}
      />
      <div className="app-ambient-grid absolute inset-0" />
    </div>
  );
}
