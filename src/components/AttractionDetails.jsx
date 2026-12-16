import React from 'react';
import './AttractionDetails.css';

function AttractionDetails({ attraction, isAdded, onAddAttraction }) {
  if (!attraction) {
    return null;
  }

  const LocationIcon = () => (
    <svg
      className="attraction-details__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 22s7-6.2 7-13a7 7 0 1 0-14 0c0 6.8 7 13 7 13Zm0-10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    </svg>
  );

  const PhoneIcon = () => (
    <svg
      className="attraction-details__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.3 1.3.4 2.7.6 4.1.6.7 0 1.2.5 1.2 1.2v3.5c0 .7-.5 1.2-1.2 1.2C10.2 21.4 2.6 13.8 2.6 4.3c0-.7.5-1.2 1.2-1.2h3.5c.7 0 1.2.5 1.2 1.2 0 1.4.2 2.8.6 4.1.1.4 0 .9-.3 1.2l-2.2 1.2Z" />
    </svg>
  );

  const ClockIcon = () => (
    <svg
      className="attraction-details__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 22a10 10 0 1 1 10-10 10 10 0 0 1-10 10Zm0-18a8 8 0 1 0 8 8 8 8 0 0 0-8-8Zm1 8.4 3.3 2-1 1.6-4.3-2.6V7h2v5.4Z" />
    </svg>
  );

  const ExternalLinkIcon = () => (
    <svg
      className="attraction-details__link-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z" />
    </svg>
  );

  return (
    <article className="attraction-details">
      <div className="attraction-details__header">
        <h2 className="attraction-details__title">
          {attraction.name}
        </h2>

        {attraction.category && (
          <span className="attraction-details__category">
            {attraction.category}
          </span>
        )}
      </div>

      {attraction.description && (
        <p className="attraction-details__description">
          {attraction.description}
        </p>
      )}

      <div className="attraction-details__information">
        {attraction.address && (
          <div className="attraction-details__row">
            <LocationIcon />
            <span>{attraction.address}</span>
          </div>
        )}

        {attraction.phone && (
          <div className="attraction-details__row">
            <PhoneIcon />
            <a href={`tel:${attraction.phone}`}>
              {attraction.phone}
            </a>
          </div>
        )}

        {attraction.openingHours && (
          <div className="attraction-details__row">
            <ClockIcon />
            <span>{attraction.openingHours}</span>
          </div>
        )}
      </div>

      {attraction.website && (
        <a
          className="attraction-details__website"
          href={attraction.website}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Odwiedź stronę</span>
          <ExternalLinkIcon />
        </a>
      )}

        <button
            className="attraction-details__add-button"
            type="button"
            onClick={() => onAddAttraction(attraction)}
            disabled={isAdded}
          >
            {isAdded ? 'Dodano do planu' : 'Dodaj do planu'}
          </button>
    </article>
  );
}

export default AttractionDetails;