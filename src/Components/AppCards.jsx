import { Link } from 'react-router';
import downloadLogo from '../assets/icon-downloads.png';
import ratingLogo from '../assets/icon-ratings.png';

const AppCards = ({ AllApp }) => {
    const { title, image, downloads, ratingAvg, id } = AllApp;

    return (
        <Link to={`/apps/details/${id}`} state={AllApp}>
            <div className='flex flex-col justify-between gap-3 bg-white p-4 rounded-md h-[440px] max-lg:h-[390px] max-md:h-[390px] cursor-pointer hover:scale-105 transition ease-in-out'>
                <div><img src={image} alt="" className='w-full h-full object-cover rounded-xl' /></div>
                <div>
                    <h1 className='py-4 text-start font-medium text-xl'>{title}</h1>
                    <div className='flex justify-between'>
                        <div className='flex justify-around text-[#00D390] items-center bg-[#F1F5E8] p-2 rounded-sm'>
                            <img className='h-4 w-4 pr-0.5' src={downloadLogo} alt="" />
                            <span>{downloads}M</span>
                        </div>
                        <div className='flex justify-around text-[#00D390] items-center bg-[#FFF0E1] px-3 max-md:p-1 rounded-sm'>
                            <img className='h-4 w-4 pr-0.5' src={ratingLogo} alt="" />
                            <span className='text-[#FF8811] max-md:text-[15px]'>{ratingAvg}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default AppCards;