function PlannedAttractions({
  attractions,
  onRemoveAttraction,
  onSelectAttraction
}) {
    if (!attractions || attractions.length === 0) {
      return <p>Nie dodano jeszcze żadnych atrakcji.</p>;
    }

    return (
      <div className="planned-attractions">
        <h3>Mój plan podróży</h3>
        <ul>
          {attractions.map(attraction => (
            <li key={attraction.id}>
              <button
                type="button"
                onClick={() => onSelectAttraction(attraction)}
                >
                {attraction.name}
                </button>
              <button onClick={() => onRemoveAttraction(attraction.id)}>Usuń</button>
            </li>
          ))}
        </ul>
      </div>
    );
}

export default PlannedAttractions;