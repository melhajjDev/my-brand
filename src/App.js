import React from "react";
import braceletImg from "./images/bracelet.jpg";
import bgImg from "./images/background1.jpg";
import bg2Img from "./images/bg2.jpg";
import braceletgreen from "./images/greenOne.jpg";
import braceletblack from "./images/blackColor.jpg";
import diamond from "./images/diamond.jpg";
import necklace from "./images/necklace1.jpg";
const Hero = () => (
  <section className="position-relative overflow-hidden">
    <img
      src={bgImg}
      alt="Leather texture"
      className="w-100"
      style={{
        maxHeight: 830,
        objectFit: "cover",
        opacity: 0.95,
        filter: "grayscale(10%)",
        transform: "scaleX(-1)",
      }}
    />

    <div
      className="position-absolute top-0 start-0 w-100 h-100"
      style={{
        background:
          "linear-gradient(to bottom, rgba(0,0,0,.80), rgba(0,0,0,.55), rgba(0,0,0,.90))",
      }}
    />
    <div className="container position-absolute top-50 start-50 translate-middle">
      <p className="text-uppercase text-secondary fw-semibold small letter-spacing-wide mb-2">
        Men’s Accesories
      </p>
      <h1 className="display-5 fw-semibold text-light">
        Crafted for <span style={{ color: "var(--accent)" }}>Power</span>.
        Designed for <span style={{ color: "var(--accent)" }}>Presence</span>.
      </h1>

      <div className="d-flex gap-2 mt-4">
        <button className="btn btn-accent px-4 py-2 rounded-3">
          Shop bracelets
        </button>
        <button className="btn btn-outline-ivory px-4 py-2 rounded-3">
          Shop necklaces
        </button>
      </div>

      <p className="lead text-secondary mt-3" style={{ maxWidth: 720 }}>
        Statement bracelets and necklaces in premium metals and onyx. Minimal
        silhouettes, obsessive finishing built to elevate the modern gentleman.
      </p>
    </div>
  </section>
);

const Feature = ({ label, text }) => (
  <div className="text-center">
    <div className="badge badge-accent text-uppercase fw-semibold">{label}</div>

    <p className="mt-2 mb-0 text-light">{text}</p>
  </div>
);

const ProductCard = ({ img, title, price, tag }) => (
  <div className="card card-luxe h-100 rounded-4 overflow-hidden">
    <div className="ratio ratio-1x1">
      <img
        src={img}
        className="w-100 h-100"
        alt={title}
        style={{ objectFit: "cover" }}
      />
    </div>
    <div className="card-body">
      <div className="d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0 text-light">{title}</h5>
        <span className="fw-semibold" style={{ color: "var(--accent)" }}>
          {price}
        </span>
      </div>
      {tag && <p className="card-text mt-2 text-secondary small">{tag}</p>}
      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-accent flex-fill">Add to cart</button>
        <button className="btn btn-outline-ivory flex-fill">View</button>
      </div>
    </div>
  </div>
);

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark sticky-top  border-dark">
    <div className="container">
      <a className="navbar-brand fw-semibold" href="#">
        <span style={{ color: "#e3c39d" }}>GLEAMEN</span>
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-2">
          <li className="nav-item">
            <a className="nav-link" href="#shop">
              Shop
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#story">
              Story
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#reviews">
              Reviews
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
);

export default function App() {
  return (
    <>
      <Navbar />

      <Hero />

      {/* Features */}

      {/* Featured Products */}
      <section id="shop" className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <p className="text-uppercase  small mb-1">Featured</p>
            <h2 className="h1 text-light">
              The <span style={{ color: "var(--gold)" }}>Essentials</span>
            </h2>
            <p>Handpicked pieces that define the collection.</p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-4">
              <ProductCard
                title="Onyx Clover Bracelet"
                price="$40"
                tag="Sterling silver • Onyx inlay"
                img={braceletblack}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <ProductCard
                title="Cuban Link Bracelet"
                price="$40"
                tag="Sterling silver • 8mm"
                img={braceletgreen}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <ProductCard
                title="Signet Pendant"
                price="$40"
                tag="Matte black chain • 50cm"
                img={diamond}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section
        id="story"
        className="py-5"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(171,170,168,.10), transparent 60%)",
        }}
      >
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-6">
              <img
                src={necklace}
                alt="Craft"
                className="img-fluid rounded-4"
                style={{
                  border: "1px solid var(--border)",
                  height: 520,
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </div>
            <div className="col-md-6">
              <p className="text-uppercase text-secondary small mb-2">
                Philosophy
              </p>
              <h3 className="h1 text-light">
                Minimal form.{" "}
                <span style={{ color: "var(--gold)" }}>Maximal</span> presence.
              </h3>
              <p className="text-secondary">
                Each piece is engineered for everyday wear with a discreet,
                unmistakable silhouette.
              </p>
              <ul>
                <li>Hypoallergenic finishing and hand-polished edges.</li>
                <li>Tarnish-resistant coatings for extended longevity.</li>
                <li>Sustainably sourced metals and packaging.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="  py-5 bg-opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(171,170,168,.10), transparent 60%)",
        }}
      >
        <div className="container">
          <div className="row row-cols-2 row-cols-md-4 g-4 text-secondary">
            <div className="col">
              <Feature label="Materials" text="925 Sterling • 18k finish" />
            </div>
            <div className="col">
              <Feature label="Guarantee" text="Lifetime warranty" />
            </div>
            <div className="col">
              <Feature label="Delivery" text="Worldwide shipping" />
            </div>
            <div className="col">
              <Feature label="Durability" text="Water & sweat resistant" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <p className="text-uppercase small mb-1 text-secondary">Reviews</p>
            <h2 className="h1 text-light">
              Trusted by{" "}
              <span style={{ color: "var(--gold)" }}>professionals</span>{" "}
              worldwide
            </h2>
            <p className="text-secondary">
              From boardrooms to late nights, our pieces keep their edge.
            </p>
          </div>
          <div className="row g-4">
            {[
              ["“The finish is unreal. Subtle but commanding.”", "Karim A."],
              [
                "“Wears comfortably with a suit or tee. Daily staple.”",
                "Marc D.",
              ],
              ["“Finally a men’s line that feels truly premium.”", "Yousef N."],
            ].map(([q, n]) => (
              <div className="col-md-4" key={n}>
                <div className="card card-luxe rounded-4 p-4">
                  <p className="text-light mb-3">{q}</p>
                  <p className=" small mb-0">{n}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        id="contact"
        className="py-5 border-top border-dark"
        style={{ backgroundColor: "white" }}
      >
        <div className="container">
          <div className="text-center mx-auto" style={{ maxWidth: 620 }}>
            <h3 className="h2 " style={{ color: "#2a4567" }}>
              Join the{" "}
              <span style={{ color: "var(--gold)" }}>Inner Circle</span>
            </h3>
            <p className="text-secondary">
              Early access to drops, limited editions, and private events.
            </p>
            <form
              className="d-flex gap-2 flex-column flex-sm-row justify-content-center mt-3"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed!");
              }}
            >
              <input
                type="email"
                className="form-control input-dark rounded-3"
                placeholder="Your email"
                style={{ backgroundColor: "white" }}
                required
              />
              <button className="btn btn-gold rounded-3 px-4" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 border-top border-dark">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <small>
            © {new Date().getFullYear()} Your Brand. All rights reserved.
          </small>
          <div className="d-flex gap-3">
            <a
              href="#"
              className="link-light link-underline-opacity-0 link-underline-opacity-75-hover"
            >
              Privacy
            </a>
            <a
              href="#"
              className="link-light link-underline-opacity-0 link-underline-opacity-75-hover"
            >
              Terms
            </a>
            <a
              href="#"
              className="link-light link-underline-opacity-0 link-underline-opacity-75-hover"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
