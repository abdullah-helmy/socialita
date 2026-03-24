import './index.css';
import Navbar from './Pages/Navbar';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark, faPhotoVideo } from '@fortawesome/free-solid-svg-icons';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Profile from './Pages/Profile';
import Reels from './Pages/Reels';
import LandingPage from './Pages/LandingPage';
import MALE from "./img/male avatar.jpg";
import FEMALE from "./img/female avatar.jpg";
import Footer from './Pages/Footer';

function App() {
  const [friends, setFriends] = useState([
    { name: 'Michael Doe', image: MALE },
    { name: 'Jane Doe', image: FEMALE },
    { name: 'Jake Doe', image: MALE },
    { name: 'Emily Doe', image: FEMALE },
    { name: 'James Doe', image: MALE },
    { name: 'Sarah Doe', image: FEMALE },
  ]);
  const [activePage, setActivePage] = useState('landing');
  const [isDark, setIsDark] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    if (activePage === 'reels') {
      document.body.className = 'tw-bg-black';
    } else {
      document.body.className = isDark ? 'tw-bg-slate-100' : 'tw-bg-slate-900';
    }
  }, [isDark, activePage]);

  const darkModeHandler = () => setIsDark(prev => !prev);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setSignedIn(true);
        setActivePage('home');
        setUsername(user.email);
      } else {
        setSignedIn(false);
        setActivePage('landing');
        setUsername('');
      }
    });

    return () => unsubscribe();
  }, []);

  const user = auth.currentUser;

  return (
    <>
      {signedIn ? (
        <div className='tw-flex tw-flex-col'>
          <Navbar setActivePage={setActivePage} isDark={isDark} darkModeHandler={darkModeHandler} setSignedIn={setSignedIn} friends={friends} setFriends={setFriends} />

          {activePage === 'home' ? <Home setActivePage={setActivePage} isDark={isDark} /> : null}
          {activePage === 'profile' ? <Profile isDark={isDark} /> : null}
          {activePage === 'reels' ? <Reels /> : null}

          <ul className={`tw-absolute tw-right-0 tw-mt-20 tw-w-80  ${activePage === 'reels' ? 'tw-hidden' : 'tw-hidden xl:tw-block'} ${isDark ? '' : 'tw-text-white'}`}>
            <p className='tw-text-slate-500 tw-text-xl tw-font-bold'>Contacts</p>
            {friends.map((friend, index) => (
              <li className={`tw-flex tw-w-full tw-py-2 tw-px-3 ${isDark ? 'hover:tw-bg-slate-200' : 'hover:tw-bg-slate-600'}`} key={index}>
                <img className="tw-rounded-full tw-size-8 tw-p-0" src={friend.image} alt="" />
                <p>&nbsp;&nbsp;{friend.name}</p>
                <button className={`tw-ml-auto tw-px-2 tw-py-1 tw-rounded-lg ${isDark ? 'tw-bg-slate-300' : 'tw-bg-slate-700 tw-text-white'}`} onClick={() => setFriends(friends.filter(f => f.name !== friend.name))}>Remove</button>
              </li>
            ))}
          </ul>

          <ul className={`tw-absolute tw-left-0 tw-mt-20 tw-w-80 tw-z-0 ${activePage === 'reels' ? 'tw-hidden' : 'tw-hidden xl:tw-block'}`}>
            <li className={`tw-flex tw-cursor-pointer tw-py-2 tw-px-3 ${isDark ? 'hover:tw-bg-slate-200' : 'hover:tw-bg-slate-600'}`} onClick={() => setActivePage('profile')}>
              <img className="tw-rounded-full tw-size-8 tw-p-0" alt="" src={MALE} />&nbsp;&nbsp;
              <p className={`tw-align-middle ${isDark ? '' : 'tw-text-white'}`}>{user.displayName}</p>
            </li>
            <li className={`tw-flex tw-cursor-pointer tw-py-2 tw-px-3 ${isDark ? 'hover:tw-bg-slate-200' : 'hover:tw-bg-slate-600 tw-text-white'}`} onClick={() => setActivePage('reels')}><FontAwesomeIcon icon={faPhotoVideo} />&nbsp;&nbsp; Reels</li>
            <li className={`tw-flex tw-cursor-pointer tw-py-2 tw-px-3 ${isDark ? 'hover:tw-bg-slate-200' : 'hover:tw-bg-slate-600 tw-text-white'}`}><FontAwesomeIcon icon={faBookmark} />&nbsp;&nbsp; Saved</li>
          </ul>
        </div>
      ) : (
        <>
          {activePage === 'login' ? <Login setSignedIn={setSignedIn} activePage={activePage} setActivePage={setActivePage} username={username} setUsername={setUsername} /> : null}
          {activePage === 'landing' ? (
            <>
              <LandingPage setActivePage={setActivePage} />
              <Footer />
            </>
          ) : null}
        </>
      )}
    </>
  );
}

export default App;