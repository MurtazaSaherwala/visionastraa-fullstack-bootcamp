function StationCard({id, name, location, available}) {
    return (
        <div className="station-card">
            <div className="card-header">
                <h3>{name}</h3>
                <span className={`status-badge ${available ? "available" : "occupied"}`}>
                    {available ? "Available" : "Occupied"}
                </span>
            </div>
            
            <p className="station-location">
                {location}
            </p>
        </div>
    );
}

export default StationCard;