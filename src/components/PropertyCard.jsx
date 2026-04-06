function PropertyCard({ property, index = 0, compact = false }) {
  return (
    <article
      className={`property-card ${compact ? 'property-card-compact' : ''}`.trim()}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="card-image-wrap">
        <img className="card-image" src={property.image} alt={property.alt} />
        <span className="card-badge">{property.status}</span>
      </div>
      <div className="card-body">
        <div className="card-topline">
          <span className="card-type">{property.type}</span>
          <strong className="card-price">{property.price}</strong>
        </div>
        <h3>{property.name}</h3>
        <p className="card-location">{property.location}</p>
        <p className="card-summary">{property.summary}</p>
        <div className="property-specs" aria-label="รายละเอียดห้อง">
          <span>{property.bedrooms} ห้องนอน</span>
          <span>{property.bathrooms} ห้องน้ำ</span>
          <span>{property.area}</span>
        </div>
        <div className="chip-row">
          {property.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default PropertyCard
