import { useLocation, } from 'react-router';
import downloadLogo from '../assets/icon-downloads.png'
import ratingLogo from '../assets/icon-ratings.png'
import reviewLogo from '../assets/icon-review.png'
import { useState } from 'react';
import ReviewChart from '../Components/ReviewChart';

const AppDetail = ({ AllApp, addInstalledApp }) => {
    const { state } = useLocation();
    const [isInstalled, setIsInstalled] = useState(false);


    const handleInstall = (e) => {
        e.stopPropagation(); // Prevent card click from triggering navigation
        setIsInstalled(true);
        if (addInstalledApp) {
            addInstalledApp(AllApp); // Add app to installed list
        }
    };

    if (!state) {
        return (
            <div className="col-span-4 flex justify-center items-center my-10">
                <NotFoundPage></NotFoundPage>
            </div>
        );
    }

    const { title, image, downloads, ratingAvg, companyName, reviews, size, description, ratings } = state;

    return (
        <div>
            <div className=" flex max-md:flex-col p-20 max-md:p-10 gap-40 max-md:gap-10 max-lg:gap-10 max-lg:p-10 ">
                <div>
                    <img src={image} alt={title} className="mx-auto w-100 rounded-lg mb-6" />
                </div>

                <div className='flex-1'>
                    <div className=' border-b-2 border-[#632EE3]'>
                        <h1 className="text-4xl max-md:text-2xl font-bold mb-2">{title}</h1>
                        <p className='mb-5'>Developed By <span className='text-[#632EE3] font-medium'>{companyName}</span></p>
                    </div>

                    <div className='my-10 flex '>
                        <div className='flex items-center gap-2 px-7'>
                            <div className='text-center'>
                                <div>Total Downloads</div><div className='text-3xl font-extrabold my-1'>{downloads}M</div>
                            </div>

                            <div>
                                <img src={downloadLogo} alt="" className='' />
                            </div>
                        </div>

                        <div className='flex items-center gap-2 px-7'>
                            <div className='text-center'>
                                <div>Total Downloads</div><div className='text-3xl font-extrabold my-1'>{ratingAvg}M</div>
                            </div>

                            <div>
                                <img src={ratingLogo} alt="" className='' />
                            </div>
                        </div>

                        <div className='flex items-center gap-2 px-7'>
                            <div className='text-center'>
                                <div>Total Downloads</div><div className='text-3xl font-extrabold my-1'>{reviews}M</div>
                            </div>

                            <div>
                                <img src={reviewLogo} alt="" className='' />
                            </div>
                        </div>
                    </div>

                    <div>
                        <button
                            className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white py-6 px-6 text-lg mt-4'
                            onClick={handleInstall}
                            disabled={isInstalled}
                        >
                            {isInstalled ? 'Installed' : `Install ( ${size}GB )`}
                        </button>
                    </div>
                </div>
            </div>

            <div className='px-20 max-md:p-10 max-lg:p-10 pb-20'>
                <ReviewChart ratings={ratings} />
            </div>

            <div className='px-20 max-md:p-10 max-lg:p-10'>
                <h1 className="text-4xl font-bold mb-2">Description</h1>
                <p className='text-[#627382] mb-10'>{description}</p>
            </div>
        </div>
    );
};

export default AppDetail;
