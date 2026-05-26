<template>
  <div class="page-shell about-page min-h-screen bg-gray-100 py-12">
    <div class="container mx-auto px-4">
      <h1 class="page-title text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">About SOS Schools</h1>

      <div class="content-stack max-w-3xl mx-auto space-y-8">
        <Card class="info-card">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
          <p class="text-lg text-gray-600 leading-relaxed">
            <strong>SOS Schools</strong> (often part of SOS Children's Villages) provide holistic, community-focused education designed to empower vulnerable youth and break the cycle of poverty. We combine rigorous academics with practical, career-ready skills.
          </p>
        </Card>

        <Card class="info-card">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">Our Programs</h2>
          <ul class="feature-list space-y-3">
            <li v-for="program in programs" :key="program.title" class="program-item flex items-start">
              <span class="list-marker text-blue-600 font-bold mr-3">&bull;</span>
              <div>
                <span class="text-gray-800 font-semibold">{{ program.title }}: </span>
                <span class="text-gray-600">{{ program.description }}</span>
              </div>
            </li>
          </ul>
        </Card>

        <Card class="info-card">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">What Makes Us Different</h2>
          <ul class="feature-list space-y-3">
            <li v-for="difference in differences" :key="difference" class="difference-item flex items-start">
              <span class="list-marker list-marker-check text-blue-600 font-bold mr-3">&#10003;</span>
              <span class="text-gray-600 text-lg">{{ difference }}</span>
            </li>
          </ul>
        </Card>

        <Card class="info-card">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">Our Core Values</h2>
          <div class="space-y-4">
            <div>
              <h3 class="font-bold text-blue-600 mb-2">Holistic Growth</h3>
              <p class="text-gray-600">We nurture the psychological, physical, emotional, and intellectual development of every student.</p>
            </div>
            <div>
              <h3 class="font-bold text-blue-600 mb-2">Inclusive Community</h3>
              <p class="text-gray-600">We champion access to quality education for children and youth from all backgrounds.</p>
            </div>
            <div>
              <h3 class="font-bold text-blue-600 mb-2">Future-Focused</h3>
              <p class="text-gray-600">We emphasize practical, market-ready skills to prepare students for real-world success and lifelong independence.</p>
            </div>
          </div>
        </Card>

        <Card class="info-card">
          <h2 class="text-3xl font-bold text-gray-800 mb-4">Get In Touch</h2>
          <p class="text-gray-600 mb-4">Interested in learning more about <strong>SOS Schools</strong> or our programs?</p>
          <div class="contact-grid grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="contact-card">
              <p class="font-semibold text-gray-700">Email</p>
              <p class="text-blue-600">shejaguellon@gmail.com</p>
            </div>
            <div class="contact-card">
              <p class="font-semibold text-gray-700">Phone</p>
              <p class="text-blue-600">+250783123456</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/ui/Card.vue'

const programs = ref([
  {
    title: 'Early Childhood Development (ECD) & Primary',
    description: 'Building a strong educational foundation in a warm, child-friendly environment.'
  },
  {
    title: 'Secondary & International Programs',
    description: 'Offering demanding academic programs that cultivate leadership and global citizenship.'
  },
  {
    title: 'Technical & Vocational Education (TVET)',
    description: 'Equipping students with employable skills in fields like ICT, electronics, carpentry, and accountancy.'
  }
])

const differences = ref([
  'Backed by the global network of SOS Children\'s Villages with proven impact',
  'Hands-On Learning: Practical, workshop-based training with industry internships',
  'Expert Faculty: Caring instructors blending academic theory with real-world industry experience',
  'Supportive Environment: Dedicated pastoral care and child protection protocols'
])
</script>
