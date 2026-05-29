<script setup>
<<<<<<< HEAD
import Navbar from './components/ui/navbar.vue';
import Footer from './components/ui/footer.vue';
</script>

<template>
  <Navbar />
  <router-view />
  <Footer/>
</template>
 
=======
import Footer from './components/Footer.vue'
import Button from './components/ui/Button.vue'
</script>

<template>
  <div class="app-shell min-h-screen flex flex-col bg-gray-100">
    <header class="site-header bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div class="nav-shell container mx-auto px-4 py-4 flex items-center justify-between">
        <router-link to="/" class="brand-lockup flex items-center space-x-3 hover:opacity-80 transition">
          <img src="@/assets/image.png" alt="SOS Logo" class="brand-mark h-12 w-12 object-contain">
          <div>
            <h1 class="brand-title text-2xl font-bold">SOS Schools</h1>
            <p class="brand-tagline text-xs text-blue-100">Empowering Youth Through Education</p>
          </div>
        </router-link>

        <nav class="primary-nav hidden md:flex items-center space-x-4">
          <Button to="/" variant="secondary" size="sm">Home</Button>
          <Button to="/blog" variant="secondary" size="sm">Blog</Button>
          <Button to="/about" variant="secondary" size="sm">About</Button>
        </nav>

        <div class="md:hidden"></div>
      </div>

      <nav class="mobile-nav md:hidden flex flex-col px-4 pb-4 space-y-2">
        <Button to="/" variant="secondary" size="sm" class="w-full">Home</Button>
        <Button to="/blog" variant="secondary" size="sm" class="w-full">Blog</Button>
        <Button to="/about" variant="secondary" size="sm" class="w-full">About</Button>
      </nav>
    </header>

    <main class="site-main flex-grow">
      <router-view />
    </main>

    <Footer />
  </div>
</template>
>>>>>>> 9e40a6f9b952f0de418c0196eae17bd9087c9d53
