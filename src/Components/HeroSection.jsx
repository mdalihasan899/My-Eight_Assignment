import GoogleLogo from '../assets/fi_16076057.png';
import AppStoreLogo from '../assets/Group.png';
import HeroImage from '../assets/hero.png';

const HeroSection = () => {
    return (
        <div>
            <div className='text-center max-md:px-5'>
                <h1 className=' font-bold text-7xl max-md:text-5xl'>We Build <br />
                    <span className='text-7xl max-md:text-5xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
                <p className='text-[#627382] max-md:text-sm my-4'>
                    At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.
                </p>
                <button className='btn mr-4 font-semibold text-lg'><img width={25} src={GoogleLogo} alt="" />Google play</button>
                <button className='btn font-semibold text-lg'><img width={25} src={AppStoreLogo} alt="" />App store</button>
            </div>

            <div className='mt-10 flex justify-center'>
                <img width={750} src={HeroImage} alt="" className=' max-md:w-100'/>
            </div>

            <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-center p-20 max-md:p-10'>
                <h1 className='text-5xl max-md:text-3xl max-lg:text-4xl font-bold mb-10'>Trusted by Millions, Built for You</h1>

                <div className='flex justify-between px-[183px] max-lg:p-10 max-md:px-0'>
                    <div className='text-center'>
                        <div className='text-[#d0d0d0] max-md:text-[12px]'>Total Downloads</div><div className='text-6xl max-md:text-2xl max-lg:text-3xl font-extrabold my-3'>29.6M</div><div className='text-[#d0d0d0] max-md:text-[12px]'> 21% more than last month</div>
                    </div>

                    <div className='text-center'>
                        <div className='text-[#d0d0d0] max-md:text-[12px]'>Total Reviews</div><div className='text-6xl max-md:text-2xl max-lg:text-3xl font-extrabold my-3'>906K</div><div className='text-[#d0d0d0] max-md:text-[12px]'> 46% more than last month</div>
                    </div>

                    <div className='text-center'>
                        <div className='text-[#d0d0d0] max-md:text-[12px]'>Active Apps</div><div className='text-6xl max-md:text-2xl max-lg:text-3xl font-extrabold my-3'>132+</div><div className='text-[#d0d0d0] max-md:text-[12px]'>31 more will Launch</div>
                    </div>

                </div>
            </div>

            <div className='text-center mt-20'>
                <h1 className=' text-5xl max-md:text-3xl font-semibold mb-4'>Trending Apps</h1>
                <p className='text-[#627382] mb-10'>Explore All Trending Apps on the Market developed by us</p>
            </div>
        </div>
    );
};

export default HeroSection;