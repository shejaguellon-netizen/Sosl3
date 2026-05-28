<template>
  <section class="places">
    <h1 class="title">Explore Rwanda</h1>
    <p class="subtitle">Discover the beauty of a land of a thousand hills</p>

    <div class="place-grid">
      <div class="place-card" v-for="place in places" :key="place.id">
        <h2>{{ place.name }}</h2>
        <p>{{ place.description }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Places",
  data() {
    return {
      places: [
        {
          id: 1,
          name: "Northern Province",
          description: "Home to Volcanoes National Park and gorilla trekking adventures."
        },
        {
          id: 2,
          name: "Southern Province",
          description: "Rich in culture, history, and the famous King’s Palace Museum."
        },
        {
          id: 3,
          name: "Eastern Province",
          description: "Known for Akagera National Park and stunning savannah landscapes."
        },
        {
          id: 4,
          name: "Western Province",
          description: "Lake Kivu, scenic hills, and breathtaking views of the Congo Nile Trail."
        },
        {
          id: 5,
          name: "Kigali City",
          description: "The vibrant capital with modern life, museums, and nightlife."
        }
      ]
    };
  }
};
</script>

<style scoped>
.places {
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

.place-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.place-card {
  background: #f5f9ff;
  padding: 1.5rem;
  border-radius: 8px;
  transition: transform 0.2s ease;
}

.place-card:hover {
  transform: translateY(-5px);
  background: #eaf2ff;
}

.place-card h2 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

.place-card p {
  font-size: 1rem;
  color: #444;
}
</style>
