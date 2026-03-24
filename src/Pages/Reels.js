import COFFEE from '../vid/coffee.mp4';
import MOONLIGHT from '../vid/moonlight.mp4';
import MORNING from '../vid/morning.mp4';
import EMILY_VID from '../vid/emily_cooking.mp4';
import MALE from "../img/male avatar.jpg";
import FEMALE from "../img/female avatar.jpg";

const videos = [
    {
        name: 'Joseph Doe',
        id: Date.now() - new Date('2026 Jan 5').getTime(),
        prof: MALE,
        date: '2026 January 5',
        source: COFFEE,
    },
    {
        name: 'Anna Doe',
        id: Date.now() - new Date('2026 Jan 12').getTime(),
        prof: FEMALE,
        date: '2026 January 12',
        source: MOONLIGHT,
    },
    {
        name: 'Thomas Doe',
        id: Date.now() - new Date('2026 Feb 15').getTime(),
        prof: MALE,
        date: '2026 February 15',
        source: MORNING,
    },
    {
        name: 'Ginny Doe',
        id: Date.now() - new Date('2026 Feb 20').getTime(),
        prof: FEMALE,
        date: '2026 February 20',
        source: EMILY_VID,
    },
];

const Reels = () => {
    return (
        <ul className='tw-flex tw-flex-col tw-items-center'>
            {videos.map((video, index) => (
                <li className='tw-h-[800px] tw-w-[600px] tw-my-4 max-md:tw-w-full' key={index}>
                    <div className='tw-relative tw-h-full tw-w-full'>
                        <video className='tw-w-full tw-h-full tw-object-cover' src={video.source} controls={true} />
                        <div className="tw-flex tw-absolute tw-top-5 tw-left-5">
                            <img className="tw-rounded-full tw-size-8 tw-p-0" src={video.prof} alt="" />
                            <div>
                                <p className="tw-font-bold tw-text-white">{video.name}</p>
                                <p className="tw-text-white">{video.date}</p>
                            </div>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default Reels;