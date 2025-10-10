import { Outlet, useLoaderData, useLocation } from "react-router";
import AppCards from "../Components/AppCards";
import AppSearch from "../Components/AppSearch";
import { useState, useEffect } from "react";
import NotFoundPage from "../Components/NotFoundPage";

const Apps = () => {
    const AllApps = useLoaderData();
    const [searchTerm, setSearchTerm] = useState("");
    const location = useLocation();
    // State to store installed apps
    const [installedApps, setInstalledApps] = useState(() => {
        const saved = localStorage.getItem('installedApps');
        return saved ? JSON.parse(saved) : [];
    });

    // Persist installedApps to localStorage
    useEffect(() => {
        localStorage.setItem('installedApps', JSON.stringify(installedApps));
    }, [installedApps]);

    // Function to add an app to the installed list
    const addInstalledApp = (app) => {
        setInstalledApps((prev) => {
            if (!prev.some((installedApp) => installedApp.id === app.id)) {
                return [...prev, app];
            }
            return prev;
        });
    };

    const filteredApps = AllApps.filter(app =>
        app.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const isAppsRoute = location.pathname === '/apps';

    return (
        <div className='text-center p-20 max-lg:p-15 max-md:p-5 '>
            {isAppsRoute && (
                <>
                    <div>
                        <h1 className='text-5xl max-md:text-3xl font-semibold mb-4'>Our All Applications</h1>
                        <p className='text-[#627382] mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>
                    </div>
                    <div className='flex justify-between items-center'>
                        <h1 className="font-semibold text-2xl max-md:text-lg max-md:w-2/5">(<span>{filteredApps.length}</span>) Apps Found</h1>
                        <AppSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
                    </div>
                    <div className="grid grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 gap-3 my-10">
                        {filteredApps.length > 0 ? (
                            filteredApps.map(app => (
                                <AppCards key={app.id} AllApp={app} addInstalledApp={addInstalledApp} />
                            ))
                        ) : (
                            <div className="col-span-4 flex justify-center items-center my-10">
                                <NotFoundPage></NotFoundPage>
                            </div>
                        )}
                    </div>
                </>
            )}
            <Outlet context={{ addInstalledApp, installedApps }} />
        </div>
    );
};

export default Apps;