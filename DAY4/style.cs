/* 1. Global Safety Rules (Prevent horizontal overflow & oversized images) */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* 2. Replace fixed container widths with fluid max-width */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* Example desktop multi-column section */
.features-grid {
  display: flex;
  gap: 2rem;
}

/* 3. Media Query for Tablets & Mobile (768px and below) */
@media (max-width: 768px) {
  /* Stack navigation vertically */
  .navbar {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
  }

  .nav-links {
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
  }

  /* Stack multi-column layouts vertically */
  .features-grid,
  .hero {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }

  /* Scale down large headings and spacing */
  h1 {
    font-size: 1.85rem;
    line-height: 1.25;
  }

  p {
    font-size: 1rem;
  }

  /* Make buttons easy to tap on mobile */
  .cta-btn {
    width: 100%;
    max-width: 280px;
    padding: 0.85rem 1.5rem;
  }

  .footer {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
}