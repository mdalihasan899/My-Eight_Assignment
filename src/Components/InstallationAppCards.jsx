import downloadLogo from '../assets/icon-downloads.png'
import ratingLogo from '../assets/icon-ratings.png'
import appLogo from '../assets/demo-app (4).webp'

const InstallationAppCards = () => {
    return (
        <div className=' flex justify-between items-center p-4 bg-white rounded-md my-4'>
            <div className='flex justify-between items-center gap-3'>
                <div><img width={80} src={appLogo} alt="" /></div>
                <div>
                    <h1>Name</h1>
                    <div className='flex justify-around gap-3'>
                        <div className='flex justify-around text-[#00D390] items-center' ><img className=' h-4 w-4 pr-0.5' src={downloadLogo} alt="" /><span>9</span>M</div>
                        <div className='flex justify-around text-[#00D390] items-center' ><img className=' h-4 w-4 pr-0.5' src={ratingLogo} alt="" /><span>5</span></div>
                        <div><span>Size</span>MB</div>
                    </div>
                </div>
            </div>

            <div>
                <a className="btn bg-[#00D390] text-white font-semibold py-3 px-4">Uninstall</a>
            </div>
        </div>
    );
};

export default InstallationAppCards;