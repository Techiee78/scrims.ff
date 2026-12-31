export default function AppBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="app-ambient-base absolute inset-0" />
      <div className="absolute -right-28 -top-44 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-[132px]" />
      <div className="absolute -left-32 bottom-[-9rem] h-[27rem] w-[27rem] rounded-full bg-accent/16 blur-[142px]" />
      <div className="absolute left-[52%] top-[34%] h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-fuchsia-500/[0.07] blur-[150px]" />
      <div className="app-ambient-grid absolute inset-0" />
    </div>
  );
}
