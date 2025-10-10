import downloadLogo from '../assets/icon-downloads.png'
import ratingLogo from '../assets/icon-ratings.png'


const HomeAppCards = ({ app }) => {
    
    const {image, title, ratingAvg, downloads} = app;

    return (
        <div>
            <div className=' flex flex-col justify-between gap-3 bg-white p-4 rounded-md h-[425px] max-lg:h-[325px] max-md:h-[325px] cursor-pointer hover:scale-105 transition ease-in-out'>
                <div><img src={image} alt="" className='w-full h-full object-cover rounded-xl ' /></div>
                <div>
                    <h1 className='py-4 text-start'>{title}</h1>
                    <div className=' flex justify-between'>

                        <div className='flex justify-around text-[#00D390] items-center' ><img className=' h-4 w-4 pr-0.5' src={downloadLogo} alt="" /><span>{downloads}</span>M</div>

                        <div className='flex justify-around text-[#00D390] items-center' ><img className=' h-4 w-4 pr-0.5' src={ratingLogo} alt="" /><span>{ratingAvg}</span></div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeAppCards;