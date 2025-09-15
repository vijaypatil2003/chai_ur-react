function HeroSection() {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          Your feet deserve the best. We provide comfort, quality, and style so
          you can step with confidence every day. Your feet deserve the best. We provide comfort, quality, and style so
          you can step with confidence every day. Your feet deserve the best. We provide comfort, quality, and style so
          you can step with confidence every day. 
        </p>

        <div className="hero-buttons">
          <button>Shop Now</button>
          <button>Category</button>
        </div>

        <div className="shopping">
          <p>Available On</p>
          <div className="brand-logos">
            <img src="/Images/amazon.png" alt="Amazon" />
            <img src="/Images/flipkart.png" alt="Flipkart" />
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img src="/Images/shoe_image.png" alt="Shoes" />
      </div>
    </main>
  );
}

export default HeroSection;
