<template>
  <section class="services">
    <h1 class="title">Our Services</h1>
    <p class="subtitle">Explore Rwanda with comfort and style</p>

    <div class="service-grid">
      <div class="service-card" v-for="service in services" :key="service.id">
        <h2>{{ service.name }}</h2>
        <p>{{ service.description }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Services",
  data() {
    return {
      services: [
        {
          id: 1,
          name: "Guided Tours",
          description: "Professional guides to show you Rwanda’s hidden gems."
        },
        {
          id: 2,
          name: "Transport Services",
          description: "Comfortable vehicles for city rides and countryside trips."
        },
        {
          id: 3,
          name: "Hotel Booking",
          description: "We help you find and book the best accommodations."
        },
        {
          id: 4,
          name: "Cultural Experiences",
          description: "Immerse yourself in Rwanda’s traditions, music, and dance."
        },
        {
          id: 5,
          name: "Wildlife Safaris",
          description: "Discover gorillas, national parks, and the land of a thousand hills."
        }
      ]
    };
  }
};
</script>

<style scoped>
.services {
  padding: 2rem;
  text-align: center;
}

.title {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 2rem;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.service-card {
  background: #f0f8f5;
  padding: 1.5rem;
  border-radius: 8px;
  transition: transform 0.2s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  background: #e6f5eb;
}

.service-card h2 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

.service-card p {
  font-size: 1rem;
  color: #444;
}
</style>
