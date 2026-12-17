import Nav from '../components/nav.jsx';
import Star from '../components/bg.jsx';
import c from '../pdfs/c.pdf';
import Quiz from '../pdfs/codeQuiz.pdf';
import cpp from '../pdfs/cpp.pdf';
import IBM from '../pdfs/IBMCE CEWXAI1IN Certificate _ VIT.pdf';
import py from '../pdfs/py.pdf';

const PROFILES = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sai-charan-kotari-08159b293/' },
  { name: 'GitHub', url: 'https://github.com/SaiCharanKotari' },
  { name: 'ClipFlow', url: 'https://clipflow.cliy.me' },
  { name: 'SteamHub', url: 'https://steamhub.me' },
];

const CERTIFICATES = [
  {
    name: 'AWS Cloud Practitioner (Trained)',
    links: [
      {
        label: 'Drive',
        url: 'https://drive.google.com/file/d/1QbtUL2SLdiXLcM77x9K0h-EkqIKL_vJ0/view?usp=sharing',
      },
    ],
  },
  {
    name: 'IBM Gen AI (VIT)',
    links: [
      { label: 'PDF', url: IBM },
      {
        label: 'Drive',
        url: 'https://drive.google.com/file/d/1lsVOdC-YwuefRCOvgyPolNC3vM1E_N2B/view?usp=sharing',
      },
    ],
  },
  {
    name: 'Python Course, IIT Bombay',
    links: [{ label: 'PDF', url: py }],
  },
  {
    name: 'Coding Quiz Certificate',
    links: [{ label: 'PDF', url: Quiz }],
  },
  {
    name: 'C++ Course, IIT Bombay',
    links: [{ label: 'PDF', url: cpp }],
  },
  {
    name: 'C Course, IIT Bombay',
    links: [{ label: 'PDF', url: c }],
  },
];

const EDUCATION = [
  'B.Tech: CSE (AI & Robotics) | Vellore Institute of Technology – Chennai || 2023 – 2027',
  'Intermediate | Bhashyam Junior College – Andhra Pradesh || 2021 – 2023',
  'High School | Bhashyam High School – Andhra Pradesh || 2020 – 2021',
];

function LinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path
        fillRule="evenodd"
        d="M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037.75.75 0 0 1-.646 1.353 5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Zm-7.389 4.267a.75.75 0 0 1 1-.353 5.25 5.25 0 0 1 1.449 8.45l-4.5 4.5a5.25 5.25 0 1 1-7.424-7.424l1.757-1.757a.75.75 0 1 1 1.06 1.06l-1.757 1.757a3.75 3.75 0 1 0 5.304 5.304l4.5-4.5a3.75 3.75 0 0 0-1.035-6.037.75.75 0 0 1-.354-1Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ProjectsCerti() {
  return (
    <div className="w-full min-h-screen pb-12 text-white">
      <Star />
      <div className="relative z-10 grid grid-rows-[minmax(88px,15vh),1fr] min-h-screen w-full text-sm md:text-lg">
        <Nav />
        <div className="mt-10 px-6 max-w-5xl mx-auto w-full space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-center font-bold text-lg md:text-xl mb-4 tracking-wide">
                Profiles
              </h2>
              <ul className="flex flex-col justify-start gap-4 w-full items-center">
                {PROFILES.map((item) => (
                  <li key={item.name} className="flex items-center gap-1">
                    <span>{item.name}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-xs"
                      aria-label={item.name}
                    >
                      <LinkIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-center font-bold text-lg md:text-xl mb-4 tracking-wide">
                Certificates
              </h2>
              <ul className="flex flex-col justify-start gap-3 w-full items-center">
                {CERTIFICATES.map((cert) => (
                  <li key={cert.name} className="flex flex-wrap items-center justify-center gap-1 text-center">
                    <span>{cert.name}</span>
                    {cert.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-xs gap-1"
                      >
                        <LinkIcon />
                        {cert.links.length > 1 && <span className="text-xs">{link.label}</span>}
                      </a>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/15 pt-8 text-center space-y-3">
            <h2 className="font-bold text-lg md:text-xl tracking-wide">Education</h2>
            <ul className="space-y-2 text-xs sm:text-sm md:text-base text-zinc-200">
              {EDUCATION.map((edu) => (
                <li key={edu}>{edu}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsCerti;
