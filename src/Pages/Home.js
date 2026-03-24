import { useReducer, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage, faThumbsUp, faVideo, faXmark } from "@fortawesome/free-solid-svg-icons";
import MICHAEL from '../img/Michael Doe.jpg';
import MORNING from '../vid/morning.mp4';
import MALE from "../img/male avatar.jpg";
import FEMALE from "../img/female avatar.jpg";
import JAKE_IMG from '../img/jake_workout.jpg';
import JAMES_IMG from '../img/james_image.jpg';
import EMILY_VID from '../vid/emily_cooking.mp4';

export const ACTION = {
    ADD_POST: 'add_post',
    UPDATE_POST: 'update_post',
    DELETE_POST: 'delete_post',
    LIKE_POST: 'like_post',
};

const hardcodedPosts = [
    {
        name: 'Jane Doe',
        id: Date.now() - new Date('2026 Feb 5').getTime(),
        prof: FEMALE,
        date: '2026 February 5',
        content: 'Falling in love with someone, \nyou had no intentions on falling for \nis the most beautiful kind of love. \nNo forcing chemistry or trying to save them. \nJust a pure, raw connection, that created on its own.',
        images: null,
        videos: null,
        likes: 0,
    },
    {
        name: 'Michael Doe',
        id: Date.now() - new Date('2026 Jan 15').getTime(),
        prof: MALE,
        date: '2026 January 15',
        content: '',
        images: [MICHAEL],
        videos: null,
        likes: 0,
    },
    {
        name: 'Sarah Doe',
        id: Date.now() - new Date('2026 Mar 1').getTime(),
        prof: FEMALE,
        date: '2026 March 1',
        content: 'The best morning is that starts with a cup of coffee.',
        images: null,
        videos: [MORNING],
        likes: 0,
    },
    {
        name: 'Jake Doe',
        id: Date.now() - new Date('2026 Mar 10').getTime(),
        prof: MALE,
        date: '2026 March 10',
        content: 'Just finished an amazing workout! Feeling energized and ready for the day. 💪',
        images: [JAKE_IMG],
        videos: null,
        likes: 0,
    },
    {
        name: 'Emily Doe',
        id: Date.now() - new Date('2026 Mar 15').getTime(),
        prof: FEMALE,
        date: '2026 March 15',
        content: 'Exploring new recipes in the kitchen today. Who knew cooking could be so fun?',
        images: null,
        videos: [EMILY_VID],
        likes: 0,
    },
    {
        name: 'James Doe',
        id: Date.now() - new Date('2026 Mar 20').getTime(),
        prof: MALE,
        date: '2026 March 20',
        content: 'Reflecting on the week. Grateful for good friends and new opportunities.',
        images: [JAMES_IMG],
        videos: null,
        likes: 0,
    },
];

const Home = (props) => {
    const [showForm, setShowForm] = useState(false);
    const [content, setContent] = useState('');
    const [videos, setVideos] = useState([]);
    const [images, setImages] = useState([]);

    const reducer = (state, { type, payload }) => {
        switch (type) {
            case ACTION.ADD_POST:
                return [...state, payload];
            case ACTION.DELETE_POST:
                return state.filter(post => post.id !== payload.id);
            case ACTION.UPDATE_POST:
                return state.map(post => post.id === payload.id ? { ...post, ...payload } : post);
            case ACTION.LIKE_POST:
                return state.map(post => post.id === payload.id ? { ...post, likes: post.likes + 1 } : post);
            default:
                return state;
        }
    };

    const [posts, dispatch] = useReducer(reducer, hardcodedPosts);

    const handleSubmit = (e) => {
        dispatch({
            type: ACTION.ADD_POST,
            payload: {
                id: Date.now(),
                content,
                likes: 0,
                images,
                videos
            },
        });

        alert('Downloading your post...');
        setShowForm(false);
        setContent('');
        setImages([]);
        setVideos([]);
    };

    return (
        <div>
            {showForm ? (
                <form className={`tw-flex tw-flex-col tw-place-self-center tw-text-center tw-w-[600px] max-sm:tw-w-96 tw-border-[1px] tw-rounded-lg tw-shadow-slate-300 tw-p-4 tw-my-4 ${props.isDark ? 'tw-bg-white tw-border-slate-300' : 'tw-bg-slate-700 tw-text-white tw-border-slate-600'}`} onSubmit={handleSubmit}>
                    <button type="submit" className="tw-w-fit tw-bg-sky-500 tw-text-white tw-px-1 tw-my-1 tw-py-1 tw-rounded-lg">Post</button>
                    <textarea className="tw-border-[1px] tw-border-none tw-my-1" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                    <div className="tw-flex">
                        <button type="button" onClick={() => document.getElementById('imageInput').click()}><FontAwesomeIcon icon={faImage} /></button>
                        <button type="button" onClick={() => document.getElementById('videoInput').click()}><FontAwesomeIcon icon={faVideo} /></button>
                    </div>
                    <input id="imageInput" className="tw-my-1 tw-hidden" type="file" accept="image/*" multiple={true} onChange={(e) => {
                        const files = Array.from(e.target.files);
                        const urls = files.map(file => URL.createObjectURL(file));
                        setImages(urls);
                    }} />
                    <input id="videoInput" className="tw-my-1 tw-hidden" type="file" accept="video/*" multiple={true} onChange={(e) => {
                        const files = Array.from(e.target.files);
                        const urls = files.map(file => URL.createObjectURL(file));
                        setVideos(urls);
                    }} />

                    <div className="tw-grid tw-grid-cols-3 tw-gap-1 tw-m-auto">
                        {images.map((image, index) => (
                            <div className="tw-relative">
                                <img className="tw-w-full tw-object-cover" key={index} src={image} alt="Something went wrong..." />
                                <button type="button" className="tw-absolute tw-top-1 tw-right-1 tw-bg-red-500 tw-rounded-full tw-p-1" onClick={() => setImages(images.filter((_, i) => i !== index))}><FontAwesomeIcon icon={faXmark} /></button>
                            </div>
                        ))}
                        {videos.map((video, index) => (
                            <div className="tw-relative">
                                <video className="tw-w-full tw-object-cover" key={index} src={video} controls={true} />
                                <button type="button" className="tw-absolute tw-top-1 tw-right-1 tw-bg-red-500 tw-rounded-full tw-p-1" onClick={() => setVideos(videos.filter((_, i) => i !== index))}><FontAwesomeIcon icon={faXmark} /></button>
                            </div>
                        ))}
                    </div>
                </form>
            ) : (
                <p className={`tw-place-self-center tw-text-center tw-w-[600px] max-sm:tw-w-96 tw-border-[1px] tw-rounded-lg tw-shadow-slate-300 tw-p-4 tw-my-4 ${props.isDark ? 'tw-bg-white tw-border-slate-300' : 'tw-bg-slate-700 tw-text-white tw-border-slate-600'}`} onClick={() => setShowForm(true)}>
                    What's on your mind?
                </p>
            )}

            <ul className="tw-flex tw-flex-col tw-items-center tw-relative">
                {posts.map(post => (
                    <li key={post.id} className={`tw-text-center tw-w-[600px] max-sm:tw-w-96 tw-border-[1px] tw-rounded-lg tw-p-4 tw-my-4 ${props.isDark ? 'tw-bg-white tw-border-slate-300' : 'tw-bg-slate-700 tw-text-white tw-border-slate-600'}`}>
                        <div className="tw-flex tw-w-full">
                            <img className="tw-rounded-full tw-size-8 tw-p-0" src={post.prof} alt="" />
                            <div>
                                <p className="tw-font-bold">{post.name}</p>
                                <p className={props.isDark ? 'tw-text-slate-600' : 'tw-text-slate-300'}>{post.date}</p>
                            </div>
                            <button className={`tw-relative tw-right-3 tw-ml-auto tw-rounded-full tw-p-1 ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600'}`} onClick={() => dispatch({ type: ACTION.DELETE_POST, payload: { id: post.id } })}><FontAwesomeIcon icon={faXmark} /></button>
                        </div>
                        <p>{post.content}</p>
                        <div className="tw-grid tw-grid-cols-3 tw-gap-1 tw-m-auto">
                            {post.images && post.images.map((image, index) => <img className="tw-w-full tw-object-cover" key={index} src={image} alt="Something went wrong..." />)}
                            {post.videos && post.videos.map((video, index) => <video className="tw-w-full tw-object-cover" key={index} src={video} controls={true} />)}
                        </div>
                        <button onClick={() => dispatch({ type: ACTION.LIKE_POST, payload: { id: post.id } })}><FontAwesomeIcon icon={faThumbsUp} /> {post.likes}</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Home;