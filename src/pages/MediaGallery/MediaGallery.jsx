import "./MediaGallery.css";

function MediaGallery() {

  const stats = [
    {
      id: 1,
      title: "Photos",
      count: "486",
    },
    {
      id: 2,
      title: "Albums",
      count: "24",
    },
  ];

  const mediaItems = [
    {
      id: 1,
      mediaTitle: "Annual Town Hall 2026",
      category: "Corporate Event",
      uploadedOn: "12 July 2026",
      uploadedBy: "Corporate Communications",
      image: "/images/townhall.jpg",
      description:
        "Highlights from the Annual Town Hall featuring leadership presentations, employee recognitions, and strategic business updates.",
    },
    {
      id: 2,
      mediaTitle: "Leadership Development Workshop",
      category: "Training",
      uploadedOn: "10 July 2026",
      uploadedBy: "Learning & Development",
      image: "/images/workshop.jpg",
      description:
        "Interactive leadership workshop covering communication, innovation, and strategic decision-making with employees.",
    },
    {
      id: 3,
      mediaTitle: "CSR Tree Plantation Drive",
      category: "CSR",
      uploadedOn: "08 July 2026",
      uploadedBy: "Corporate Social Responsibility",
      image: "/images/csr.jpg",
      description:
        "Employees participated in the annual tree plantation initiative promoting sustainability and environmental responsibility.",
    },
    {
      id: 4,
      mediaTitle: "Innovation Showcase",
      category: "Technology",
      uploadedOn: "05 July 2026",
      uploadedBy: "Technology Team",
      image: "/images/innovation.jpg",
      description:
        "Engineering teams showcased innovative products, prototypes, and technology demonstrations during Innovation Week.",
    },
  ];

  return (
    <main className="media-gallery">

      {/* Welcome Banner */}

      <section className="media-gallery__welcome">

        <div className="media-gallery__welcome-content">

          <span className="media-gallery__tag">
            Company Memories
          </span>

          <h1 className="media-gallery__title">
            Media Gallery
          </h1>

          <p className="media-gallery__description">
            Explore memorable moments from company events, celebrations,
            workshops, CSR initiatives, employee activities, and corporate
            milestones through our centralized media gallery.
          </p>

        </div>

        <div className="media-gallery__summary">

          {stats.map(({ id, title, count }) => (

            <article
              key={id}
              className="media-gallery__summary-card"
            >

              <h2 className="media-gallery__summary-value">
                {count}
              </h2>

              <p className="media-gallery__summary-label">
                {title}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* Latest Media */}

      <section className="media-gallery__content">

        <h2 className="media-gallery__section-title">
          Latest Media
        </h2>

        <div className="media-gallery__list">

          {mediaItems.map(
            ({
              id,
              mediaTitle,
              category,
              uploadedOn,
              uploadedBy,
              image,
              description,
            }) => (

              <article
                key={id}
                className="media-gallery__card"
              >

                {/* Image */}

                <div className="media-gallery__thumbnail">

                  <img
                    src={image}
                    alt={mediaTitle}
                    className="media-gallery__image"
                  />

                </div>

                {/* Header */}

                <header className="media-gallery__card-header">

                  <div className="media-gallery__badges">

                    <span className="media-gallery__category">
                      {category}
                    </span>

                  </div>

                  <span className="media-gallery__date">
                    📅 {uploadedOn}
                  </span>

                </header>

                {/* Body */}

                <h3 className="media-gallery__media-title">
                  {mediaTitle}
                </h3>

                <div className="media-gallery__uploader-section">

                  <span className="media-gallery__uploader-label">
                    Uploaded By
                  </span>

                  <span className="media-gallery__uploader">
                    {uploadedBy}
                  </span>

                </div>

                <p className="media-gallery__description-text">
                  {description}
                </p>

                {/* Footer */}

                <footer className="media-gallery__footer">

                  <div className="media-gallery__info-box">

                    <span className="media-gallery__info-label">
                      Uploaded By
                    </span>

                    <span className="media-gallery__info-value">
                      {uploadedBy}
                    </span>

                  </div>

                  <div className="media-gallery__info-box">

                    <span className="media-gallery__info-label">
                      Category
                    </span>

                    <span className="media-gallery__info-value">
                      {category}
                    </span>

                  </div>

                </footer>

              </article>

            )
          )}

        </div>

      </section>

    </main>
  );
}

export default MediaGallery;