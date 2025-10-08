import InstallationAppCards from "../Components/InstallationAppCards";



const Installation = () => {
    return (
        <div className='text-center px-20 py-4'>
            <div>
                <h1 className=' text-5xl font-semibold'>Your Installed Apps</h1>
                <p className='text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            </div>

            <div className=' flex justify-between items-center'>
                <h1 className=" font-semibold text-2xl">1 Apps Found</h1>
                <div className="dropdown dropdown-center">
                    <div tabIndex={0} role="button" className="btn m-1">Click</div>
                    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a>Item 1</a></li>
                        <li><a>Item 2</a></li>
                    </ul>
                </div>
            </div>

            <div>
                <InstallationAppCards></InstallationAppCards>
            </div>
        </div>
    );
};

export default Installation;