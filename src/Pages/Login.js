import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faSquareCheck, faSquareXmark } from '@fortawesome/free-solid-svg-icons';
import { auth, db } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import SIGN from '../img/sign in image.jpg';

const Login = (props) => {
    const [showSignIn, setShowSignIn] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [signInUsername, setSignInUsername] = useState('');
    const [signInPassword, setSignInPassword] = useState('');

    const handleSignUp = async (e) => {
        e.preventDefault();

        try {
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredentials.user;

            await setDoc(doc(db, "users", user.uid), {
                username: props.username,
                email: user.email,
                createdAt: new Date(),
            });

            await updateProfile(user, {
                displayName: props.username,
            });

            props.setUsername(props.username);
            showSignIn(true);
        } catch (error) {
            console.log(error.message);
        }
    };

    const handleSignIn = async (e) => {
        e.preventDefault();

        try {
            const userCredentials = await signInWithEmailAndPassword(auth, signInUsername, signInPassword);
            const user = userCredentials.user;
            const userDoc = await getDoc(doc(db, "users", user.uid));

            props.setActivePage('home');
            props.setSignedIn(true);

            if (userDoc.exists()) {
                props.setUsername(user.displayName || userDoc.data().username || user.email);
            } else {
                props.setUsername(user.displayName || user.email);
            }
        } catch (error) {
            console.log(error.message);
            alert('Invalid credentials.');
        }
    };

    return (
        <>
            <div className="tw-flex lg:tw-flex-row min-[320px]:tw-flex-col">
                <button className='tw-absolute tw-top-2 tw-left-2 tw-h-fit tw-bg-white tw-shadow-sm tw-shadow-slate-500 tw-rounded-full tw-m-auto tw-p-2' onClick={() => props.setActivePage('landing')}><FontAwesomeIcon icon={faArrowLeft} /></button>
                {showSignIn ? (
                    <>
                        <form className='tw-bg-white tw-shadow-sm tw-shadow-slate-500 xl:tw-mx-60 lg:tw-mx-20 tw-my-72 max-lg:tw-my-64 max-md:tw-mx-auto tw-p-5 tw-flex tw-flex-col tw-rounded-xl' onSubmit={handleSignIn}>
                            <p className='tw-text-xl tw-font-bold tw-mb-4 tw-mx-auto'>Sign in</p>
                            <input className='tw-border-[1px] tw-border-black tw-rounded-full tw-p-2 tw-my-2' type='email' placeholder='email' value={signInUsername} autoComplete='off' onChange={(e) => setSignInUsername(e.target.value)} />
                            <input className='tw-border-[1px] tw-border-black tw-rounded-full tw-p-2' type='password' placeholder='password' value={signInPassword} autoComplete='new-password' onChange={(e) => setSignInPassword(e.target.value)} />
                            <button className='tw-bg-sky-500 tw-rounded-lg tw-text-white tw-w-fit tw-m-auto tw-p-2 tw-my-2' type='submit'>Sign in</button>

                            <p>If you do not have an account, <button onClick={() => setShowSignIn(false)}>create an account</button>.</p>
                        </form>
                    </>
                ) : (
                    <>
                        <form className='tw-bg-white tw-shadow-sm tw-shadow-slate-500 xl:tw-mx-56 lg:tw-mx-20 tw-my-52 max-lg:tw-my-52 max-md:tw-mx-auto tw-p-5 tw-flex tw-flex-col tw-rounded-xl' onSubmit={handleSignUp}>
                            <p className='tw-text-xl tw-font-bold tw-mb-4 tw-mx-auto'>Register</p>
                            <div>
                                <p>{password.length >= 8 ? <FontAwesomeIcon className='tw-text-green-600' icon={faSquareCheck} /> : <FontAwesomeIcon className='tw-text-red-600' icon={faSquareXmark} />}Password has at least 8 characters.</p>
                                <p>{/[!@#$%&*^({})-]/.test(password) ? <FontAwesomeIcon className='tw-text-green-600' icon={faSquareCheck} /> : <FontAwesomeIcon className='tw-text-red-600' icon={faSquareXmark} />}Password has to contain special characters !@#$%&*^-.</p>
                                <p>{password === confirmPassword && password.length !== 0 ? <FontAwesomeIcon className='tw-text-green-600' icon={faSquareCheck} /> : <FontAwesomeIcon className='tw-text-red-600' icon={faSquareXmark} />}Password and confirm password must be the same.</p>
                            </div>
                            <input className='tw-border-[1px] tw-border-black tw-rounded-full tw-p-2 tw-my-2' type='text' placeholder='username' value={props.username} onChange={(e) => props.setUsername(e.target.value)} />
                            <input className='tw-border-[1px] tw-border-black tw-rounded-full tw-p-2' type='email' placeholder='email' onChange={(e) => setEmail(e.target.value)} />
                            <input className='tw-border-[1px] tw-border-black tw-rounded-full tw-p-2 tw-my-2' type='password' placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                            <input className='tw-border-[1px] tw-border-black tw-rounded-full tw-p-2' type='password' placeholder='confirm password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                            <button className='tw-bg-sky-500 tw-rounded-lg tw-text-white tw-w-fit tw-m-auto tw-p-2 tw-my-2' type='submit'>Register</button>

                            <p>If you already have an account, <button onClick={() => setShowSignIn(true)}>sign in</button>.</p>
                        </form>
                    </>
                )}
                <img className='tw-hidden lg:tw-block tw-absolute xl:tw-w-[50%] lg:tw-w-[30%] tw-h-screen tw-right-0 ' src={SIGN} alt='No internet connection' />
            </div>
        </>
    );
};

export default Login;