<template>
  <section class="about">
    <h1 class="title">About Us</h1>
    <p class="subtitle">Discover Rwanda, the land of a thousand hills</p>

    <div class="about-content">
      <p>
        Welcome to <strong>VISIT RWANDA</strong>, your gateway to exploring one of Africa’s most
        breathtaking destinations. Our mission is to showcase Rwanda’s natural beauty,
        vibrant culture, and unforgettable experiences.
      </p>
      <p>
        From gorilla trekking in Volcanoes National Park to relaxing by Lake Kivu,
        we connect travelers with authentic adventures. Whether you’re seeking
        wildlife safaris, cultural immersion, or modern city life in Kigali,
        we’ve got you covered.
      </p>
      <p>
        With professional guides, tailored services, and a passion for hospitality,
        we ensure every journey is memorable. Join us and discover why Rwanda
        is truly the land of a thousand hills.
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: "About"
};
</script>

<style scoped>
.about {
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

.about-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
  line-height: 1.6;
  font-size: 1rem;
  color: #444;
}

.about-content p {
  margin-bottom: 1rem;
}
</style>
