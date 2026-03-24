import { useEffect, useReducer, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage, faPen, faThumbsUp, faVideo, faXmark } from "@fortawesome/free-solid-svg-icons";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

export const ACTION = {
    ADD_POST: 'add_post',
    UPDATE_POST: 'update_post',
    DELETE_POST: 'delete_post',
    LIKE_POST: 'like_post',
};

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const Profile = (props) => {
    const date = new Date();
    const [showForm, setShowForm] = useState(false);
    const [content, setContent] = useState('');
    const [videos, setVideos] = useState([]);
    const [images, setImages] = useState([]);
    const [postID, setPostID] = useState(null);
    const [editContent, setEditContent] = useState('');
    const [editImages, setEditImages] = useState([]);
    const [editVideos, setEditVideos] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
        });

        return () => unsubscribe();
    }, []);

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

    const [posts, dispatch] = useReducer(reducer, []);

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
                    <textarea className="tw-border-none tw-my-1 tw-w-full" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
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

            <ul className="tw-flex tw-flex-col tw-items-center ">
                {posts.map(post => (
                    <li key={post.id} className="tw-bg-white tw-text-center tw-w-[600px] tw-border-[1px] tw-border-slate-300 tw-rounded-lg tw-shadow-slate-300 tw-p-4 tw-my-4">
                        <div className={`tw-flex tw-w-full ${postID === post.id ? 'tw-hidden' : ''}`}>
                            <img className="tw-rounded-full tw-size-8 tw-p-0" src={post.prof} alt="" />
                            <div>
                                <p className="tw-font-bold">{currentUser.displayName}</p>
                                <p className={props.isDark ? 'tw-text-slate-600' : 'tw-text-slate-300'}>{date.getFullYear()} {months[date.getMonth()]} {date.getDay()}</p>
                            </div>
                            <button className={`tw-relative tw-left-[10rem] tw-ml-auto tw-rounded-full tw-p-1 ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600'}`} onClick={() => dispatch({ type: ACTION.DELETE_POST, payload: { id: post.id } })}><FontAwesomeIcon icon={faXmark} /></button>
                            <button className={`tw-relative tw-right-3 tw-ml-auto tw-rounded-full tw-p-1 ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600'}`} onClick={() => {
                                setPostID(post.id);
                                setEditContent(post.content);
                                setEditImages(post.images || []);
                                setEditVideos(post.videos || []);
                            }}>
                                <FontAwesomeIcon icon={faPen} />
                            </button>
                        </div>
                        <p className={postID === post.id ? 'tw-hidden' : ''}>{date.getFullYear()} {months[date.getMonth()]} {date.getDate()}</p>
                        <p className={postID === post.id ? 'tw-hidden' : ''}>{post.content}</p>
                        <div className={`tw-grid tw-grid-cols-3 tw-gap-1 ${postID === post.id ? 'tw-hidden' : ''}`}>
                            {post.images && post.images.map((image, index) => <img className="tw-w-full tw-object-cover" key={index} src={image} alt="Something went wrong..." />)}
                            {post.videos && post.videos.map((video, index) => <video className="tw-w-full tw-object-cover" key={index} src={video} />)}
                        </div>
                        <button className={postID === post.id ? 'tw-hidden' : ''} onClick={() => dispatch({ type: ACTION.LIKE_POST, payload: { id: post.id } })}><FontAwesomeIcon icon={faThumbsUp} /> {post.likes}</button>

                        {postID === post.id && (
                            <div classname="tw-flex tw-flex-col tw-items-start tw-my-2">
                                <div className="tw-flex">
                                    <button className="tw-w-fit tw-bg-sky-500 tw-text-white tw-px-1 tw-my-1 tw-py-1 tw-rounded-lg" onClick={() => {
                                        dispatch({
                                            type: ACTION.UPDATE_POST,
                                            payload: {
                                                id: post.id,
                                                content: editContent,
                                                likes: post.likes,
                                                images: editImages,
                                                videos: editVideos,
                                            },
                                        });
                                        setPostID(null);
                                        setEditContent('');
                                        setEditImages([]);
                                        setEditVideos([]);
                                    }}>Save</button>
                                    <button className={`tw-w-fit tw-px-1 tw-my-1 tw-mx-2 tw-py-1 tw-rounded-lg ${props.isDark ? 'tw-bg-slate-200' : 'tw-bg-slate-600 tw-text-white'}`} onClick={() => {
                                        setPostID(null);
                                        setEditContent('');
                                        setEditImages([]);
                                        setEditVideos([]);
                                    }}>Cancel</button>
                                </div>

                                <textarea className="tw-border-none tw-w-full tw-my-1" value={editContent} onChange={(e) => setEditContent(e.target.value)}></textarea>
                                <div className="tw-flex">
                                    <button type="button" onClick={() => document.getElementById(`editImageInput-${post.id}`).click()}><FontAwesomeIcon icon={faImage} /></button>
                                    <button type="button" onClick={() => document.getElementById(`editVideoInput-${post.id}`).click()}><FontAwesomeIcon icon={faVideo} /></button>
                                </div>
                                <input id={`editImageInput-${post.id}`} className="tw-my-1 tw-hidden" type="file" accept="image/*" multiple={true} onChange={(e) => {
                                    const files = Array.from(e.target.files);
                                    const urls = files.map(file => URL.createObjectURL(file));
                                    setEditImages(urls);
                                }} />
                                <input id={`editVideoInput-${post.id}`} className="tw-my-1 tw-hidden" type="file" accept="video/*" multiple={true} onChange={(e) => {
                                    const files = Array.from(e.target.files);
                                    const urls = files.map(file => URL.createObjectURL(file));
                                    setEditVideos(urls);
                                }} />

                                <div className="tw-grid tw-grid-cols-3 tw-gap-1 tw-m-auto">
                                    {editImages.map((image, index) => (
                                        <div className="tw-relative">
                                            <img className="tw-w-full tw-object-cover" key={index} src={image} alt="Something went wrong..." />
                                            <button type="button" className="tw-absolute tw-top-1 tw-right-1 tw-bg-red-500 tw-rounded-full tw-p-1" onClick={() => setEditImages(images.filter((_, i) => i !== index))}><FontAwesomeIcon icon={faXmark} /></button>
                                        </div>
                                    ))}
                                    {editVideos.map((video, index) => (
                                        <div className="tw-relative">
                                            <video className="tw-w-full tw-object-cover" key={index} src={video} controls={true} />
                                            <button type="button" className="tw-absolute tw-top-1 tw-right-1 tw-bg-red-500 tw-rounded-full tw-p-1" onClick={() => setEditVideos(videos.filter((_, i) => i !== index))}><FontAwesomeIcon icon={faXmark} /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Profile;