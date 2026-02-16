import { useState, useEffect } from "react";
import StationCard from "../components/StationCard";
import FilterBar from "../components/FilterBar";

function ChargeFinder() {
    const [ filter, setFilter ] = useState("All");
    const [stations, setStations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        setTimeout(() => {
            const mockData = [
                {
                    id: 1,
                    name: "EV Central",
                    location: "Downtown Sector 21",
                    available: true
                },
                {
                    id: 2,
                    name: "Green Charge Hub",
                    location: "City Mall Parking",
                    available: false
                },
                {
                    id: 3,
                    name: "FastVolt Station",
                    location: "Highway Exit 9",
                    available: true
                },
                {
                    id: 4,
                    name: "PowerGrid EV",
                    location: "Tech Park Zone",
                    available: false
                }
            ];
            setStations(mockData);
            setLoading(false);
        }, 1500);
    }, [])


    const filteredStations = stations.filter((station) => {
        if (filter === "All") return true;
        if (filter === "Available") return station.available;
        if (filter === "Occupied") return !station.available;
    })

    return (
        <div className="page-container">
            <h1 className="page-title">Charge Finder</h1>
            <FilterBar filter={filter} setFilter={setFilter} />

            {loading && (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading Stations ...</p>
                </div>
            )}

            {!loading && filteredStations.length === 0 && (
                <div className="empty-state">
                    <h3>No Stations Found</h3>
                    <p>Try changing the filter selection</p>
                </div>
            )}

            {!loading && (
                <div className="stations-grid">
                    {filteredStations.map(({id, name, location, available }) => (
                        <StationCard 
                        key= {id}
                        name= {name}
                        location = {location}
                        available = {available}/>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ChargeFinder;