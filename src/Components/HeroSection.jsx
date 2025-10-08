import GoogleLogo from '../assets/fi_16076057.png';
import AppStoreLogo from '../assets/Group.png';
import HeroImage from '../assets/hero.png';

const HeroSection = () => {
    return (
        <div>
            <div className='text-center'>
                <h1 className=' font-bold text-7xl'>We Build <br />
                    <span className='text-7xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
                <p className='text-[#627382] my-4'>
                    At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.
                </p>
                <button className='btn mr-4 font-semibold text-lg'><img width={25} src={GoogleLogo} alt="" />Google play</button>
                <button className='btn font-semibold text-lg'><img width={25} src={AppStoreLogo} alt="" />App store</button>
            </div>

            <div className='mt-10 flex justify-center'>
                <img width={750} src={HeroImage} alt="" />
            </div>

            <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-center p-20'>
                <h1 className='text-5xl font-bold mb-10'>Trusted by Millions, Built for You</h1>

                <div className='flex justify-between px-[183px]'>
                    <div className='text-center'>
                        <div className='text-[#d0d0d0]'>Total Downloads</div><div className='text-6xl font-extrabold my-3'>29.6M</div><div className='text-[#d0d0d0]'> 21% more than last month</div>
                    </div>

                    <div className='text-center'>
                        <div className='text-[#d0d0d0]'>Total Reviews</div><div className='text-6xl font-extrabold my-3'>906K</div><div className='text-[#d0d0d0]'> 46% more than last month</div>
                    </div>

                    <div className='text-center'>
                        <div className='text-[#d0d0d0]'>Active Apps</div><div className='text-6xl font-extrabold my-3'>132+</div><div className='text-[#d0d0d0]'>31 more will Launch</div>
                    </div>

                </div>
            </div>

            <div className='text-center mt-20'>
                <h1 className=' text-5xl font-semibold mb-4'>Trending Apps</h1>
                <p className='text-[#627382] mb-10'>Explore All Trending Apps on the Market developed by us</p>
            </div>
        </div>
    );
};

export default HeroSection;