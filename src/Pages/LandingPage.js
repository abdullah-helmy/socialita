import { useState } from "react";
import MALE from '../img/male avatar.jpg';
import FEMALE from '../img/female avatar.jpg';
import LAPTOP from '../img/laptop.jpg';

const friends = [
    { name: 'Joseph Doe', image: MALE },
    { name: 'Anna Doe', image: FEMALE },
    { name: 'Thomas Doe', image: MALE },
    { name: 'Ginny Doe', image: FEMALE },
    { name: 'Mike Doe', image: MALE },
    { name: 'Kate Doe', image: FEMALE },
    { name: 'Adam Doe', image: MALE },
];

const LandingPage = (props) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="tw-bg-sky-500 tw-text-white sm:tw-hidden tw-flex tw-flex-row max-md:tw-flex-col tw-shadow-sm tw-shadow-slate-400 tw-p-5 tw-text-base">
                <ul className="tw-flex tw-m-auto max-sm:tw-col-span-1">
                    <li className="tw-px-4">
                        <button onClick={() => setIsOpen(prev => !prev)}>Find your friend</button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('login')}>Make Profile</button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('login')}>Sign in</button>
                    </li>
                </ul>
            </div>

            <div className="tw-bg-sky-500 tw-text-white max-sm:tw-hidden tw-flex tw-flex-row tw-shadow-sm tw-shadow-slate-400 tw-p-5 tw-text-base">
                <ul className="tw-flex tw-justify-start">
                    <li className="tw-pl-20">
                        <p className="tw-font-bold tw-text-xl">Socialita</p>
                    </li>
                </ul>

                <ul className="tw-flex tw-justify-center tw-flex-1 max-sm:tw-col-span-1">
                    <li className="tw-px-4">
                        <button onClick={() => setIsOpen(prev => !prev)}>Find your friend</button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('login')}>Make Profile</button>
                    </li>
                    <li className="tw-px-4">
                        <button onClick={() => props.setActivePage('login')}>Sign in</button>
                    </li>
                </ul>
            </div>

            <div className='tw-flex lg:tw-flex-row tw-flex-col tw-bg-white'>
                <div className='tw-flex tw-flex-col max-lg:tw-items-center tw-px-52 tw-py-96 max-lg:tw-py-20 max-lg:tw-px-10 max-sm:tw-px-5 max-sm:tw-py-20 max-xl:tw-px-20 max-xl:tw-py-60 '>
                    <p className='tw-font-bold tw-text-4xl tw-text-sky-500'>Welcome to Socialita</p>
                    <p className='tw-text-xl tw-text-sky-500'>A place to share stories, celebrate moments, and stay connected with people you care about.</p>
                    <button className='tw-rounded-lg tw-w-fit tw-bg-sky-500 tw-px-4 tw-py-2 tw-my-2 tw-text-white' onClick={() => props.setActivePage('login')}>Start browsing</button>
                </div>
                <img className='tw-w-[600px] max-xl:tw-w-[500px] max-lg:tw-w-[400px] tw-h-[400px] max-xl:tw-h-[200px] max-lg:tw-h-[200px] max-lg:tw-mx-auto lg:tw-pr-20 max-lg:tw-pb-5 max-xl:tw-px-20 lg:tw-my-auto' src={LAPTOP} alt="" />
            </div>

            <section className='tw-bg-slate-50 tw-py-16 tw-px-8'>
                <div className='tw-max-w-6xl tw-mx-auto'>
                    <div className='tw-text-center tw-mb-12'>
                        <h2 className='tw-text-4xl tw-font-bold tw-text-sky-500 tw-mb-4'>Why Socialita?</h2>
                        <p className='tw-text-lg tw-text-slate-600'>Discover why millions choose Socialita as their go-to social platform</p>
                    </div>

                    <div className='tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8 tw-mb-12'>
                        <div className='tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 hover:tw-shadow-lg'>
                            <div className='tw-text-3xl tw-text-sky-500 tw-mb-4'>📸</div>
                            <h3 className='tw-font-bold tw-text-xl tw-mb-2'>Share Moments</h3>
                            <p className='tw-text-slate-600'>Post photos, videos, and stories. Share your life with friends and followers in real-time.</p>
                        </div>

                        <div className='tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 hover:tw-shadow-lg'>
                            <div className='tw-text-3xl tw-text-sky-500 tw-mb-4'>👥</div>
                            <h3 className='tw-font-bold tw-text-xl tw-mb-2'>Connect & Network</h3>
                            <p className='tw-text-slate-600'>Find and connect with friends. Build meaningful relationships in a safe and inclusive community.</p>
                        </div>

                        <div className='tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 hover:tw-shadow-lg'>
                            <div className='tw-text-3xl tw-text-sky-500 tw-mb-4'>⚡</div>
                            <h3 className='tw-font-bold tw-text-xl tw-mb-2'>Lightning Fast</h3>
                            <p className='tw-text-slate-600'>Experience seamless performance with fast loading times and smooth interactions.</p>
                        </div>

                        <div className='tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 hover:tw-shadow-lg'>
                            <div className='tw-text-3xl tw-text-sky-500 tw-mb-4'>🎬</div>
                            <h3 className='tw-font-bold tw-text-xl tw-mb-2'>Watch Reels</h3>
                            <p className='tw-text-slate-600'>Discover entertaining short-form videos from creators around the world.</p>
                        </div>

                        <div className='tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 hover:tw-shadow-lg'>
                            <div className='tw-text-3xl tw-text-sky-500 tw-mb-4'>🔒</div>
                            <h3 className='tw-font-bold tw-text-xl tw-mb-2'>Privacy First</h3>
                            <p className='tw-text-slate-600'>Your data is protected. Control who sees your content with advanced privacy settings.</p>
                        </div>

                        <div className='tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 hover:tw-shadow-lg'>
                            <div className='tw-text-3xl tw-text-sky-500 tw-mb-4'>❤️</div>
                            <h3 className='tw-font-bold tw-text-xl tw-mb-2'>Engage & Like</h3>
                            <p className='tw-text-slate-600'>Like, comment, and share content. Express yourself and support the creators you love.</p>
                        </div>
                    </div>

                    <div className='tw-bg-sky-500 tw-text-white tw-rounded-lg tw-p-8 tw-text-center'>
                        <h3 className='tw-text-2xl tw-font-bold tw-mb-4'>Ready to Join?</h3>
                        <p className='tw-text-lg tw-mb-6'>Join thousands of users already enjoying Socialita. Create your account today and start sharing!</p>
                        <button className='tw-bg-white tw-text-sky-500 tw-font-bold tw-px-6 tw-py-3 tw-rounded-lg hover:tw-bg-slate-100' onClick={() => props.setActivePage('login')}>Create Account</button>
                    </div>
                </div>
            </section>

            {isOpen && (
                <ul className="tw-absolute tw-top-[4.2rem] tw-border-slate-400 tw-rounded-lg tw-left-[53rem] tw-overflow-y-scroll tw-h-80 tw-z-10">
                    {friends.map((friend, index) => (
                        <li className="tw-py-2 tw-px-3 hover:tw-bg-slate-200" key={index}>
                            <div className="tw-flex tw-mb-2">
                                <img className="tw-rounded-full tw-size-8 tw-p-0" src={friend.image} alt="" />
                                <p>&nbsp;&nbsp;{friend.name}</p>
                            </div>
                            <button className="tw-bg-sky-500 tw-text-white tw-px-1 tw-py-1 tw-rounded-lg">Add friend</button>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

export default LandingPage;