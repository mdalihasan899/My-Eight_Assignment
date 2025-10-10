import { Link, useLoaderData } from 'react-router';
import HomeAppCards from '../Components/HomeAppCards';
import HeroSection from '../Components/HeroSection';

const Home = () => {
    const apps = useLoaderData();

    return (
        <div className=' pt-20'>
            <div>
                <HeroSection></HeroSection>
            </div>

            <div className='grid grid-cols-4 max-md:grid-cols-2 gap-3 px-20 max-md:px-5 max-lg:px-10'>
                {
                    apps.map(app => (
                        <HomeAppCards key={app.id} app={app}></HomeAppCards>
                    ))
                }
            </div>

            <div className=' flex justify-center py-10'>
                <Link to='/apps'>
                    <button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white py-4 px-10">
                        Show All</button>
                </Link>
            </div>
        </div>
    );
};

export default Home;