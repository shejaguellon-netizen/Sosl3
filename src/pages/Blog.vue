<template>
  <div class="page-shell blog-page min-h-screen bg-gray-50 py-12">
    <div class="container mx-auto px-4">
      <h1 class="page-title text-4xl md:text-5xl font-bold text-center mb-4 text-gray-800">Blog</h1>
      <p class="page-intro text-center text-gray-600 mb-12 text-lg">Explore our latest posts and updates</p>

      <div class="blog-layout grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-8">
          <article v-for="post in posts" :key="post.id" class="blog-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div class="blog-card__media h-64 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <div class="blog-card__body p-6">
              <div class="blog-meta flex items-center justify-between mb-3">
                <span class="post-category text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{{ post.category }}</span>
                <span class="post-date text-sm text-gray-500">{{ post.date }}</span>
              </div>
              <h2 class="text-2xl font-bold text-gray-800 mb-3">{{ post.title }}</h2>
              <p class="text-gray-600 mb-4" v-html="post.excerpt"></p>
              <router-link :to="`/blog/${post.id}`" class="read-more inline-flex items-center text-blue-600 font-semibold hover:text-blue-800">
                Read Full Article
              </router-link>
            </div>
          </article>
        </div>

        <div class="blog-sidebar space-y-6">
          <Card class="sidebar-card">
            <h3 class="text-xl font-bold text-gray-800 mb-4">Categories</h3>
            <ul class="space-y-2">
              <li v-for="cat in categories" :key="cat" class="category-item text-gray-600 hover:text-blue-600 cursor-pointer transition">
                {{ cat }}
              </li>
            </ul>
          </Card>

          <Card class="sidebar-card">
            <h3 class="text-xl font-bold text-gray-800 mb-4">Recent Comments</h3>
            <p class="text-gray-600 text-sm">Comments coming soon!</p>
          </Card>

          <Card class="sidebar-card">
            <h3 class="text-xl font-bold text-gray-800 mb-4">Newsletter</h3>
            <p class="text-gray-600 text-sm mb-4">Subscribe to get the latest updates!</p>
            <input type="email" placeholder="Your email" class="newsletter-input w-full px-3 py-2 border border-gray-300 rounded-lg mb-2" />
            <Button variant="primary" class="w-full">Subscribe</Button>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/ui/Card.vue'
import Button from '../components/ui/Button.vue'

const posts = ref([
  {
    id: 1,
    title: 'Annual School Festival Kicks Off This Weekend',
    excerpt: '<strong>Join us</strong> for <em>three days</em> of <u>fun, entertainment,</u> and celebration with <strong>performances</strong> from student groups and activities for everyone.',
    category: 'Events',
    date: 'May 26, 2026'
  },
  {
    id: 2,
    title: 'Record Breaking Academic Performance',
    excerpt: 'Our <strong>students achieved outstanding</strong> results <u>this semester</u> with a <strong><em>95% pass rate.</em></strong> Read about the <u>success stories</u> inside.',
    category: 'Academic',
    date: 'May 20, 2026'
  },
  {
    id: 3,
    title: 'New Sports Team Wins Championship',
    excerpt: 'The <strong><u>newly formed</u></strong> volleyball team has <em>won</em> their <strong>first championship.</strong> Congratulations to our <strong>amazing athletes!</strong>',
    category: 'Sports',
    date: 'May 18, 2026'
  },
  {
    id: 4,
    title: 'Library Expansion Project Completed',
    excerpt: 'Our <em>school library</em> has been <strong>expanded</strong> with <u>new study areas,</u> digital <strong><em>resources,</em></strong> and a comfortable reading lounge.',
    category: 'Updates',
    date: 'May 15, 2026'
  },
  {
    id: 5,
    title: 'Student Leadership Summit',
    excerpt: '<strong>Student leaders</strong> from <em>across grades</em> participated in our <u>annual leadership summit</u> to <strong>build skills</strong> and <em>foster connections.</em>',
    category: 'Students',
    date: 'May 12, 2026'
  }
])

const categories = ref(['Events', 'Academic', 'Sports', 'Updates', 'Students', 'Technology'])
</script>
