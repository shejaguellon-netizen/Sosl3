<template>
  <section class="home">
    <header class="hero" :style="{ backgroundImage: `url(${heroImg})` }">
      <div class="hero-overlay" aria-hidden="true"></div>

      <div class="hero-content">
        <div class="hero-copy">
          <span class="eyebrow">Welcome to Rwanda</span>
          <h1>Tembera U Rwanda</h1>
          <p>
            Explore Rwanda's emerald hills, gorilla forests, and warm hospitality with
            immersive journeys designed just for you.
          </p>
        </div>
      </div>

      <div class="hero-stats">
        <div class="stat-card">
          <strong>15+</strong>
          <span>Destinations</span>
        </div>
        <div class="stat-card">
          <strong>7</strong>
          <span>Unique Tours</span>
        </div>
        <div class="stat-card">
          <strong>100%</strong>
          <span>Local Guides</span>
        </div>
      </div>
    </header>

    <main class="home-main">
      <section class="highlights">
        <div class="section-header">
          <p class="section-label">Discover the magic</p>
          <h2>Why travelers choose Rwanda</h2>
        </div>
        <div class="highlight-grid">
          <article class="highlight-card">
            <h3>Wildlife Encounters</h3>
            <p>Witness gorillas, chimpanzees, and abundant birdlife in protected national parks.</p>
          </article>
          <article class="highlight-card">
            <h3>Cultural Heritage</h3>
            <p>Connect with local communities, dance with artisans, and learn Rwanda’s history.</p>
          </article>
          <article class="highlight-card">
            <h3>Scenic Retreats</h3>
            <p>Relax beside Lake Kivu, hike volcano trails, and breathe the fresh mountain air.</p>
          </article>
        </div>
      </section>

      <section class="experience">
        <div class="experience-image">
          <img :src="rwandaImg" alt="Rwanda landscape" />
        </div>
        <div class="experience-copy">
          <span class="section-label">Featured journey</span>
          <h2>Experience Rwanda with confidence</h2>
          <p>
            From luxury lodges to adventure trails, our packages blend comfort with authenticity.
          </p>
          <ul>
            <li>Private guides and tailored itineraries</li>
            <li>Safe travel support across every region</li>
            <li>Customizable wildlife, culture, and city excursions</li>
          </ul>
        </div>
      </section>

      <section class="gallery-preview">
        <div class="gallery-text">
          <span class="section-label">Photo stories</span>
          <h2>Rwanda through the lens</h2>
          <p>Enjoy a quick glimpse of iconic scenes, vibrant towns, and breathtaking nature.</p>
        </div>
        <div class="image-grid">
          <div class="image-card">
            <img :src="kigaliImg" alt="Kigali" />
          </div>
          <div class="image-card tall">
            <img :src="africaImg" alt="Rwanda vista" />
          </div>
          <div class="image-card">
            <img :src="heroImg" alt="Rwanda landscape" />
          </div>
        </div>
      </section>
    </main>
  </section>
</template>

<script>
import heroImg from '@/assets/download12.png';
import rwandaImg from '@/assets/Rwanda.png';
import kigaliImg from '@/assets/Kigali1.png';
import africaImg from '@/assets/Africa.png';

export default {
  name: 'Home',
  data() {
    return {
      heroImg,
      rwandaImg,
      kigaliImg,
      africaImg
    };
  }
};
</script>

<style scoped>
.home {
  overflow: hidden;
}

.hero {
  position: relative;
  min-height: 85vh;
  background-size: cover;
  background-position: center center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top left, rgba(255, 255, 255, 0.08), transparent 35%),
    linear-gradient(180deg, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.4));
}

.hero-content {
  position: relative;
  z-index: 2;
  width: min(100%, 1080px);
  padding: 2rem 1.5rem;
  display: grid;
  gap: 1.5rem;
}

.hero-copy {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.eyebrow {
  display: inline-flex;
  margin-bottom: 1rem;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: #f7f7f7;
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero-copy h1 {
  font-size: clamp(3rem, 6vw, 5rem);
  line-height: 1.02;
  margin: 0;
  letter-spacing: 0.02em;
  text-shadow: 0 18px 35px rgba(0, 0, 0, 0.45);
}

.hero-copy p {
  margin: 1.5rem auto 0;
  max-width: 620px;
  font-size: 1.05rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.92);
}

.hero-actions {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  transition: transform 0.25s ease, background 0.25s ease;
  text-decoration: none;
  font-weight: 600;
}

.btn-primary {
  padding: 0.95rem 2rem;
  background: #ffd54f;
  color: #1f2937;
}

.btn-secondary {
  padding: 0.95rem 2rem;
  background: rgba(255, 255, 255, 0.18);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn:hover {
  transform: translateY(-2px);
}

.hero-stats {
  position: absolute;
  right: 2rem;
  bottom: 2rem;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(3, minmax(120px, 1fr));
  width: min(900px, calc(100% - 4rem));
  z-index: 2;
}

.stat-card {
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  border-radius: 18px;
  padding: 1rem 1.2rem;
  text-align: center;
}

.stat-card strong {
  display: block;
  font-size: 1.55rem;
  margin-bottom: 0.4rem;
  color: #fff;
}

.stat-card span {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
}

.home-main {
  padding: 4rem 1rem 6rem;
  max-width: 1160px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.section-label {
  display: inline-block;
  margin-bottom: 0.75rem;
  color: #6b7280;
  font-size: 0.9rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.section-header h2 {
  font-size: clamp(2rem, 3vw, 3rem);
  line-height: 1.1;
  margin: 0;
}

.highlight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.highlight-card {
  background: #fff;
  padding: 2rem;
  border-radius: 22px;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.highlight-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
}

.highlight-card h3 {
  font-size: 1.4rem;
  margin-bottom: 0.9rem;
}

.highlight-card p {
  color: #4b5563;
  line-height: 1.75;
}

.experience {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 2rem;
  align-items: center;
  margin-top: 4rem;
}

.experience-image {
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.15);
}

.experience-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  min-height: 420px;
}

.experience-copy {
  padding: 2rem;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.06);
}

.experience-copy h2 {
  font-size: clamp(2rem, 3vw, 2.8rem);
  margin: 0 0 1rem;
}

.experience-copy p {
  color: #4b5563;
  line-height: 1.85;
  margin-bottom: 1.5rem;
}

.experience-copy ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.85rem;
}

.experience-copy li {
  position: relative;
  padding-left: 1.75rem;
  color: #374151;
  line-height: 1.7;
}

.experience-copy li::before {
  content: '✓';
  position: absolute;
  left: 0;
  top: 0.15rem;
  color: #22c55e;
}

.gallery-preview {
  display: grid;
  gap: 2rem;
  margin-top: 5rem;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1rem;
}

.image-card {
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
}

.image-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.image-card.tall {
  grid-column: span 7;
  min-height: 430px;
}

.image-card:not(.tall) {
  grid-column: span 5;
  min-height: 210px;
}

@media (max-width: 1120px) {
  .hero-stats {
    position: static;
    grid-template-columns: repeat(3, minmax(120px, 1fr));
    margin: 2rem auto 0;
    width: 100%;
  }

  .experience {
    grid-template-columns: 1fr;
  }

  .image-card.tall,
  .image-card:not(.tall) {
    grid-column: span 12;
  }
}

@media (max-width: 768px) {
  .hero {
    min-height: 70vh;
  }

  .hero-copy h1 {
    font-size: 2.8rem;
  }

  .hero-actions {
    flex-direction: column;
  }

  .hero-stats {
    display: none;
  }

  .home-main {
    padding: 3rem 1rem 4rem;
  }
}

@media (max-width: 540px) {
  .hero-copy p {
    font-size: 1rem;
  }

  .experience-copy {
    padding: 1.5rem;
  }
}
</style>