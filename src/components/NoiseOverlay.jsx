export default function NoiseOverlay() {
  return (
    <div 
      className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03] contrast-150 brightness-100 mix-blend-overlay"
      style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
    />
  );
}
