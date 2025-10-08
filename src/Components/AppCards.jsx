import downloadLogo from '../assets/icon-downloads.png'
import ratingLogo from '../assets/icon-ratings.png'


const AppCards = ({ AllApp }) => {
    const { title, image, downloads, ratingAvg } = AllApp;


    return (
        <div>
            <div className=' flex flex-col justify-between gap-3 bg-white p-4 rounded-md h-[440px] cursor-pointer hover:scale-105 transition ease-in-out'>
                <div><img src={image} alt="" className='w-full h-full object-cover rounded-xl' /></div>
                <div>
                    <h1 className='py-4 text-start font-medium text-xl'>{title}</h1>
                    <div className=' flex justify-between'>

                        <div className='flex justify-around text-[#00D390] items-center bg-[#F1F5E8] p-2 rounded-sm' ><img className=' h-4 w-4 pr-0.5' src={downloadLogo} alt="" /><span>{downloads}</span>M</div>

                        <div className='flex justify-around text-[#00D390] items-center bg-[#FFF0E1] px-3 rounded-sm' ><img className=' h-4 w-4 pr-0.5' src={ratingLogo} alt="" /><span className='text-[#FF8811]'>{ratingAvg}</span></div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppCards;