
import { useLoaderData } from 'react-router';
import HomeAppCards from '../Components/HomeAppCards';
import HeroSection from '../Components/HeroSection';

const Home = () => {
    const apps = useLoaderData();

    return (
        <div className=' pt-20'>
            <div>
                <HeroSection></HeroSection>
            </div>

            <div className='grid grid-cols-4 gap-3 px-20'>
                {
                    apps.map(app => (
                        <HomeAppCards key={app.id} app={app}></HomeAppCards>
                    ))
                }
            </div>
        </div>
    );
};

export default Home;