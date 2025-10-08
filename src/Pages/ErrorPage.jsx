import { Link } from 'react-router';
import error404 from '../assets/error-404.png'

const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center gap-3 my-10'>
            <img width={400} src={error404} alt="" className='mb-5' />
            <h1 className=' text-5xl font-semibold'>Oops, page not found!</h1>
            <p className='text-[#627382]'>The page you are looking for is not available.</p>
            <div>
                <Link to='/' className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold py-5 px-10">Go Back!</Link>
            </div>
        </div>
    );
};

export default ErrorPage;