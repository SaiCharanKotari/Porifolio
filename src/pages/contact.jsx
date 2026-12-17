import Nav from '../components/nav.jsx';
import Star from '../components/bg.jsx';

function Contact() {
  return (
    <div className="w-full min-h-screen text-white">
      <Star />

      <div className="relative z-10 grid grid-rows-[minmax(88px,15vh),1fr] min-h-screen w-full">
        <Nav />

        <div className="flex flex-col items-center justify-center gap-6 pb-20 px-4 text-center text-base md:text-2xl">
          <div className="flex flex-row flex-wrap justify-center gap-3">
            <p className="font-semibold text-gray-400">Name:</p>
            <span className="tracking-wide">Sai Charan Kotari</span>
          </div>

          <div className="flex flex-row flex-wrap justify-center gap-3">
            <p className="font-semibold text-gray-400">Personal Mail:</p>
            <a
              href="mailto:saicharankotari@gmail.com"
              className="font-mono hover:text-white hover:underline break-all"
            >
              saicharankotari@gmail.com
            </a>
          </div>

          <div className="flex flex-row flex-wrap justify-center gap-3">
            <p className="font-semibold text-gray-400">College Mail:</p>
            <a
              href="mailto:kotarisai.charan2023@vitstudent.ac.in"
              className="font-mono hover:text-white hover:underline break-all"
            >
              kotarisai.charan2023@vitstudent.ac.in
            </a>
          </div>

          <div className="flex flex-row flex-wrap justify-center gap-3">
            <p className="font-semibold text-gray-400">Contact No:</p>
            <a
              href="tel:+918885214225"
              className="font-mono hover:text-white hover:underline"
            >
              +91 88852 14225
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
