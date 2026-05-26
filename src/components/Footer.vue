<template>
  <footer class="site-footer bg-gray-900 text-white py-8 mt-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="footer-title text-xl font-bold mb-4">SOS Blog</h3>
          <p class="footer-copy text-gray-400">Your source for school news and updates.</p>
        </div>
        <div>
          <h4 class="footer-heading text-lg font-semibold mb-4">Quick Links</h4>
          <ul class="footer-links text-gray-400 space-y-2">
            <li><router-link to="/" class="hover:text-white transition">Home</router-link></li>
            <li><router-link to="/blog" class="hover:text-white transition">Blog</router-link></li>
            <li><router-link to="/about" class="hover:text-white transition">About</router-link></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-heading text-lg font-semibold mb-4">Contact</h4>
          <p class="footer-copy text-gray-400">Email: manzi@gmail.com</p>
          <p class="footer-copy text-gray-400">Phone: +250788565030</p>
        </div>
      </div>
      <div class="footer-note border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2026 SOS Blog. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
