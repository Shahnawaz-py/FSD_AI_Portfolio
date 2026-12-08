export default function ScrollBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg-dark.jpg')" }}
      />

      {/* Subtle dark readability scrim */}
      <div className="absolute inset-0 bg-[#0b0f17]/30" />
    </div>
  );
}
