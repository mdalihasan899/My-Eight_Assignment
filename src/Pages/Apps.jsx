import { useLoaderData } from "react-router";
import AppCards from "../Components/AppCards";
import AppSearch from "../Components/AppSearch";
import { useState } from "react";
import AppNotFound from "./AppNotFound";




const Apps = () => {
    const AllApps = useLoaderData();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredApps = AllApps.filter(app =>
        app.title.toLowerCase().includes(searchTerm.toLowerCase())
    );


    return (
        <div className='text-center p-20'>
            <div>
                <h1 className=' text-5xl font-semibold mb-4'>Our All Applications</h1>
                <p className='text-[#627382] mb-10'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>

            <div className=' flex justify-between items-center'>
                <h1 className=" font-semibold text-2xl">(<span>{filteredApps.length}</span>) Apps Found</h1>

                <AppSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>


            <div className="grid grid-cols-4 gap-3 my-10">
                {filteredApps.length > 0 ? (
                    filteredApps.map(app => (
                        <AppCards key={app.id} AllApp={app} />
                    ))
                ) : (
                    <div className="col-span-4 flex justify-center items-center my-10">
                        <AppNotFound></AppNotFound>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Apps;