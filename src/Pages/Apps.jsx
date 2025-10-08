import { useLoaderData } from "react-router";
import AppCards from "../Components/AppCards";


const Apps = () => {
    const AllApps = useLoaderData();


    return (
        <div className='text-center p-20'>
            <div>
                <h1 className=' text-5xl font-semibold mb-4'>Our All Applications</h1>
                <p className='text-[#627382] mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>

            <div className=' flex justify-between items-center'>
                <h1 className=" font-semibold text-2xl">(<span>132</span> ) Apps Found</h1>

                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search Apps" />
                </label>
            </div>


            <div className='grid grid-cols-4 gap-3 my-10'>
                {
                    AllApps.map(AllApp =>(
                        <AppCards key={AllApp.id} AllApp={AllApp}></AppCards>
                    ))
                }
            </div>
        </div>
    );
};

export default Apps;