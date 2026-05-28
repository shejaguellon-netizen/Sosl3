<template>
  <section class="contact">
    <h1 class="title">Contact Us</h1>
    <p class="subtitle">We’d love to hear from you</p>

    <div class="contact-grid">
      <div class="contact-card" v-for="info in contacts" :key="info.id">
        <h2>{{ info.label }}</h2>
        <p>{{ info.value }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Contact",
  data() {
    return {
      contacts: [
        {
          id: 1,
          label: "Email",
          value: "Ahantunyaburanga@gmail.com"
        },
        {
          id: 2,
          label: "Phone",
          value: "0781234567"
        },
        {
          id: 3,
          label: "Location",
          value: "Kagugu, Kigali, Rwanda"
        }
      ]
    };
  }
};
</script>

<style scoped>
.contact {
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

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.contact-card {
  background: #fff7f0;
  padding: 1.5rem;
  border-radius: 8px;
  transition: transform 0.2s ease;
}

.contact-card:hover {
  transform: translateY(-5px);
  background: #fff0e6;
}

.contact-card h2 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

.contact-card p {
  font-size: 1rem;
  color: #444;
}
</style>
