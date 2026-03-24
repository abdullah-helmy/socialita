import { faUser, faUserGroup, faPhotoVideo, faUserCircle, faBell, faSearch, faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import MALE from "../img/male avatar.jpg";
import FEMALE from "../img/female avatar.jpg";
import LOGO from "../img/logo.png";

const navFriends = [
    { name: 'Joseph Doe', image: MALE },
    { name: 'Anna Doe', image: FEMALE },
    { name: 'Thomas Doe', image: MALE },
    { name: 'Ginny Doe', image: FEMALE },
    { name: 'Mike Doe', image: MALE },
    { name: 'Kate Doe', image: FEMALE },
    { name: 'Adam Doe', image: MALE },
];

const Navbar = (props) => {
    const [isOpen1, setIsOpen1] = useState(false);
    const [isOpen2, setIsOpen2] = useState(false);
    const [friendStatus, setFriendStatus] = useState({});

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            props.setActivePage('landing');
            props.setSignedIn(false);
            props.setUsername('');
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <>
            <div className={`sm:tw-hidden tw-flex tw-flex-row tw-shadow-sm tw-shadow-slate-400 tw-p-5 tw-text-xl max-sm:tw-grid max-sm:tw-grid-cols-2 ${props.isDark ? 'tw-bg-white' : 'tw-bg-slate-800'}`}>
                <ul className="tw-flex tw-justify-start max-sm:tw-col-span-1">
                    <li className="tw-px-4">
                        <button onClick={() => setIsOpen2(prev => !prev)}>
                            <img className="tw-rounded-full tw-size-8 tw-p-0" alt="" src={MALE} />
                        </button>
                    </li>
                    <li className="tw-px-4">
                        <button className={`tw-rounded-full tw-p-1 ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600'}`} onClick={() => props.setActivePage('home')}><FontAwesomeIcon icon={faBell} /></button>
                    </li>
                </ul>

                <ul className="tw-flex tw-justify-end max-sm:tw-col-span-1">
                    <li className="tw-px-4">
                        <form>
                            <button className={`tw-rounded-full tw-p-1 ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600'}`}><FontAwesomeIcon icon={faSearch} /></button>&nbsp;&nbsp;
                            <input className="tw-bg-slate-300 tw-border-[1px] tw-border-black tw-rounded-full tw-w-56 tw-p-2 tw-font-sans tw-text-sm max-sm:tw-hidden" placeholder="Search at Socialita" />
                        </form>
                    </li>
                </ul>

                <ul className="tw-flex tw-justify-center tw-mt-4 sm:tw-m-auto max-sm:tw-col-span-2">
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('home')}><FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faUser} /></button>
                    </li>
                    <li className="tw-px-4">
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setIsOpen1(prev => !prev);
                            }}>
                            <FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faUserGroup} />
                        </button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('reels')}><FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faPhotoVideo} /></button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('profile')}><FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faUserCircle} /></button>
                    </li>
                </ul>
            </div>

            <div className={`max-sm:tw-hidden tw-flex tw-flex-row tw-shadow-sm tw-shadow-slate-400 tw-p-5 tw-text-xl ${props.isDark ? 'tw-bg-white' : 'tw-bg-slate-800'}`}>
                <ul className="tw-flex tw-justify-start">
                    <li className="tw-px-4">
                        <button onClick={() => setIsOpen2(prev => !prev)}>
                            <img className="tw-rounded-full tw-size-8 tw-p-0" alt="" src={MALE} />
                        </button>
                    </li>
                    <li className="tw-px-4">
                        <button className={`tw-rounded-full tw-p-1 ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600'}`} onClick={() => props.setActivePage('home')}><FontAwesomeIcon icon={faBell} /></button>
                    </li>
                </ul>

                <ul className="tw-flex tw-justify-center tw-mt-4 sm:tw-m-auto">
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('home')}><FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faUser} /></button>
                    </li>
                    <li className="tw-px-4">
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setIsOpen1(prev => !prev);
                            }}>
                            <FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faUserGroup} />
                        </button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('reels')}><FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faPhotoVideo} /></button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('profile')}><FontAwesomeIcon className="tw-text-slate-400 hover:tw-text-sky-500" icon={faUserCircle} /></button>
                    </li>
                </ul>

                <ul className="tw-flex tw-justify-end">
                    <li className="tw-px-4">
                        <form className="tw-bg-slate-300 tw-border-[1px] tw-border-black tw-rounded-full tw-w-56 tw-p-2 tw-font-sans tw-text-sm" onSubmit={''}>
                            <button ><FontAwesomeIcon icon={faSearch} /></button>&nbsp;&nbsp;
                            <input className="tw-bg-transparent max-sm:tw-hidden" placeholder="Search at Socialita" />
                        </form>
                    </li>
                    <li className="tw-px-4">
                        <img className="tw-rounded-full tw-size-8 tw-p-0" alt="" src={LOGO} />
                    </li>
                </ul>
            </div>

            {isOpen1 && (
                <ul className={`tw-absolute tw-top-[4.2rem] tw-border-slate-400 tw-rounded-lg tw-left-[50rem] tw-overflow-y-scroll tw-h-80 tw-z-10 ${props.isDark ? 'tw-bg-white' : 'tw-text-white tw-bg-slate-800'}`}>
                    {navFriends.map((friend, index) => {
                        const isAdded = friendStatus[index] || false;

                        return (
                            <li className="tw-py-2 tw-px-3 hover:tw-bg-slate-200" key={index}>
                                <div className="tw-flex tw-mb-2">
                                    <img className="tw-rounded-full tw-size-8 tw-p-0" src={friend.image} alt="" />
                                    <p>&nbsp;&nbsp;{friend.name}</p>
                                </div>
                                {isAdded ? 
                                (<button className={`tw-px-1 tw-py-1 tw-rounded-lg ${props.isDark ? 'tw-bg-slate-300 tw-text-black' : 'tw-bg-slate-600 tw-text-white'}`} onClick={() => {
                                    setFriendStatus(prev => ({...prev, [index]: false}));
                                    props.setFriends(prev => prev.filter(f => f.name !== friend.name));
                                    navFriends.push(friend);
                                }}>Remove friend</button>)
                                :
                                (<button className="tw-bg-sky-500 tw-text-white tw-px-1 tw-py-1 tw-rounded-lg" onClick={() => {
                                    setFriendStatus(prev => ({...prev, [index]: true}));
                                    props.setFriends(prev => [...prev, friend]);
                                    navFriends.pop(index);
                                }}>Add friend</button>)}
                            </li>
                        );
                    })}
                </ul>
            )}

            {isOpen2 && (
                <ul className={`tw-absolute tw-top-[4.2rem] tw-border-slate-400 tw-rounded-lg tw-left-0 tw-overflow-y-scroll tw-h-80 tw-z-10 ${props.isDark ? 'tw-bg-white' : 'tw-text-white tw-bg-slate-800'}`}>
                    <li className="tw-py-2 tw-px-4 hover:tw-bg-slate-200 tw-cursor-pointer" onClick={handleSignOut}>
                        Sign out
                    </li>
                    <li className="tw-py-2 tw-px-4 hover:tw-bg-slate-200 tw-cursor-pointer" onClick={() => props.darkModeHandler()}>
                        {props.isDark ? (
                            <>
                                <FontAwesomeIcon icon={faMoon} /> &nbsp;&nbsp; Enable dark mode
                            </>
                        ) : (
                            <>
                                <FontAwesomeIcon icon={faSun} /> &nbsp;&nbsp; Enable light mode
                            </>
                        )}
                    </li>
                </ul>
            )}
        </>
    );
};

export default Navbar;