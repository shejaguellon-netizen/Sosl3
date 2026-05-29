<template>
  <section class="about">
    <!-- Hero Section -->
    <div class="hero">
      <h1>About Us</h1>
      <p>Discover Rwanda, the Land of a Thousand Hills</p>
    </div>

    <!-- Intro -->
    <div class="intro">
      <p>
        Welcome to <strong>VISIT RWANDA</strong>, your trusted gateway to exploring one of Africa’s most
        breathtaking destinations. We are dedicated to showcasing Rwanda’s natural beauty, vibrant culture,
        and unforgettable experiences to the world.
      </p>
    </div>

    <!-- Mission, Vision, Values Cards -->
    <div class="cards-grid">
      <div class="card">
        <h2>Our Mission</h2>
        <p>
          To provide travelers with authentic, safe, and enriching journeys across Rwanda —
          from gorilla trekking in Volcanoes National Park to cultural immersion in local communities.
        </p>
      </div>

      <div class="card">
        <h2>Our Vision</h2>
        <p>
          To inspire sustainable tourism and ensure every visitor leaves with lasting memories
          of Rwanda’s wonders.
        </p>
      </div>

      <div class="card">
        <h2>Our Values</h2>
        <ul>
          <li><strong>Authenticity:</strong> Real experiences rooted in Rwanda’s culture and nature.</li>
          <li><strong>Hospitality:</strong> Warm, welcoming service for every guest.</li>
          <li><strong>Sustainability:</strong> Protecting wildlife, environment, and communities.</li>
          <li><strong>Excellence:</strong> Professional guides and tailored services.</li>
        </ul>
      </div>
    </div>

    <!-- Attractions Showcase -->
    <div class="attractions">
      <h2>Top Attractions</h2>
      <div class="attractions-grid">
        <div class="attraction-card" v-for="attraction in attractions" :key="attraction.id">
          <img :src="attraction.photo" :alt="attraction.name" />
          <h3>{{ attraction.name }}</h3>
          <p>{{ attraction.description }}</p>
        </div>
      </div>
    </div>

    <!-- Timeline -->
    <div class="timeline">
      <h2>Our Journey</h2>
      <ul>
        <li><strong>2024:</strong> Founded VISIT RWANDA to promote tourism.</li>
        <li><strong>2025:</strong> Expanded services to include cultural experiences and safaris.</li>
        <li><strong>2026:</strong> Recognized as a leading tourism gateway for Rwanda.</li>
      </ul>
    </div>

    <!-- Call to Action -->
    <div class="cta">
      <h2>Plan Your Adventure</h2>
      <p>
        Ready to explore Rwanda? Contact us today and let’s design your unforgettable journey together.
      </p>
      <router-link to="/contact" class="cta-btn">Get in Touch</router-link>
    </div>
  </section>
</template>

<script>
import Kigali1 from '@/assets/Kigali1.png';
import RwandaImg from '@/assets/Rwanda.png';
import AfricaImg from '@/assets/Africa.png';
import Visitrwanda from '@/assets/Visitrwanda.png';
import Kiga from '@/assets/Kiga.png';

export default {
  name: "About",
  data() {
    return {
      attractions: [
        {
          id: 1,
          name: "Volcanoes National Park",
          description: "Home of the mountain gorillas and breathtaking volcanic landscapes.",
          photo: Kigali1
        },
        {
          id: 2,
          name: "Lake Kivu",
          description: "A stunning freshwater lake perfect for relaxation and water activities.",
          photo: RwandaImg
        },
        {
          id: 3,
          name: "Akagera National Park",
          description: "Savannah wildlife safaris with elephants, lions, and giraffes.",
          photo: AfricaImg
        },
        {
          id: 4,
          name: "Nyungwe Forest",
          description: "A lush rainforest offering canopy walks and chimpanzee tracking.",
          photo: Visitrwanda
        },
        {
          id: 5,
          name: "Kigali Genocide Memorial",
          description: "A place of remembrance and education about Rwanda’s history.",
          photo: Kiga
        }
      ]
    };
  }
};
</script>

<style scoped>
.about {
  padding: 2rem;
  font-family: Arial, sans-serif;
  color: #333;
}

/* Hero */
.hero {
  text-align: center;
  background: linear-gradient(to right, #1b5e20, #4caf50); /* dark green → light green */
  color: white;
  padding: 3rem 1rem;
  border-radius: 8px;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}
.hero p {
  font-size: 1.2rem;
}

/* Intro */
.intro {
  max-width: 900px;
  margin: 2rem auto;
  line-height: 1.7;
  font-size: 1rem;
}

/* Cards */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}
.card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.15);
}
.card h2 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}
.card p, .card ul {
  font-size: 1rem;
  color: #444;
  line-height: 1.6;
}
.card ul {
  list-style: disc;
  padding-left: 1.5rem;
}

/* Attractions */
.attractions {
  max-width: 900px;
  margin: 2rem auto;
}
.attractions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}
.attraction-card {
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
}
.attraction-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}
.attraction-card h3 {
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
}
.attraction-card p {
  font-size: 1rem;
  color: #666;
}

/* Timeline */
.timeline {
  max-width: 900px;
  margin: 2rem auto;
}
.timeline ul {
  list-style: none;
  padding: 0;
}
.timeline li {
  margin: 0.5rem 0;
}
/* CTA Button */
.cta-btn {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.8rem 1.5rem;
  background: #1b5e20; /* dark green */
  color: white;
  border-radius: 5px;
  text-decoration: none;
  transition: background 0.3s ease;
}

.cta-btn:hover {
  background: #4caf50; /* lighter green on hover */
}

</style>
