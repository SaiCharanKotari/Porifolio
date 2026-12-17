import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Profile from './profile.jsx';
import WindowWidth from '../hooks/width.jsx';

function Nav() {
  const width = WindowWidth();
  const detailsRef = useRef(null);
  const { pathname } = useLocation();

  const closeMenu = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.toLowerCase() === path.toLowerCase();
  };

  const desktopLinkClass = (path) =>
    `hover:text-zinc-400 hover:scale-105 transition-all duration-300 ${
      isActive(path) ? 'underline underline-offset-8 decoration-white/70' : ''
    }`;

  return (
    <>
      {width > 767 ? (
        <div id="tablap" className="backdrop-blur-sm text-white">
          <div className="grid grid-cols-[30%,70%] mt-6 items-center">
            <Profile />
            <div
              className="flex flex-row w-[100%] justify-between px-6 md:px-12 lg:px-24
                      text-sm md:text-lg lg:text-xl 2xl:text-2xl"
            >
              <div>
                <Link to="/">
                  <p className={desktopLinkClass('/')}>about</p>
                </Link>
              </div>
              <div>
                <Link to="/projects">
                  <p className={desktopLinkClass('/projects')}>Projects</p>
                </Link>
              </div>
              <div>
                <Link to="/ProfileCertificates">
                  <p className={desktopLinkClass('/ProfileCertificates')}>Profile|&amp;|Certificates</p>
                </Link>
              </div>
              <div>
                <Link to="/contact">
                  <p className={desktopLinkClass('/contact')}>Contact</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="backdrop-blur-sm z-30 relative text-white">
          <div id="mobile" className="flex justify-between sm:mx-16 mx-6 mt-8 items-center">
            <div className="mt-1">
              <Profile />
            </div>
            <details ref={detailsRef} className="dropdown dropdown-end z-30">
              <summary className="btn m-1">
                <div className="flex flex-row gap-1 items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                  </svg>
                  <p className="text-md">Menu</p>
                </div>
              </summary>
              <ul className="menu dropdown-content bg-base-100 rounded-box w-40 p-2 shadow z-40">
                <li><Link to="/" onClick={closeMenu} className="hover:text-zinc-400 hover:scale-105 transition-all duration-200">about</Link></li>
                <li><Link to="/projects" onClick={closeMenu} className="hover:text-zinc-400 hover:scale-105 transition-all duration-200">Projects</Link></li>
                <li><Link to="/ProfileCertificates" onClick={closeMenu} className="hover:text-zinc-400 hover:scale-105 transition-all duration-200">Profile</Link></li>
                <li><Link to="/contact" onClick={closeMenu} className="hover:text-zinc-400 hover:scale-105 transition-all duration-200">Contact</Link></li>
              </ul>
            </details>
          </div>
        </div>
      )}
    </>
  );
}

export default Nav;
