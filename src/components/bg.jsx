import star from '../videos/star.mp4';

function Star() {
  return (
    <video
      src={star}
      className="fixed inset-0 w-full h-full object-cover -z-10 pointer-events-none"
      autoPlay
      loop
      muted
      playsInline
    />
  );
}

export default Star;
