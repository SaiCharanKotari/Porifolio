import star from '../videos/star.mp4';

function Star() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-slate-950" aria-hidden="true">
      <video
        src={star}
        preload="metadata"
        className="h-full w-full object-cover opacity-55"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/90" />
    </div>
  );
}

export default Star;
