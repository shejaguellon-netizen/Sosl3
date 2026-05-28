<template>
  <div class="gallery-page px-6 py-10">
    <h1 class="font-bold text-center text-green-700 text-3xl mb-4">Gallery</h1>
    <p class="text-center text-gray-600 mb-8">
      Explore our curated collection of photos and videos from top destinations and experiences.
    </p>

    <div class="grid gap-6 md:grid-cols-2">
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div class="bg-gray-100 h-48 flex items-center justify-center text-gray-400">
          Image preview area
        </div>
        <div class="p-4">
          <h2 class="font-semibold text-lg">Beautiful Destination</h2>
          <p class="text-sm text-gray-500 mt-2">
            A sample photo showing a scenic place to inspire your next visit.
          </p>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div class="bg-gray-100 h-48 flex items-center justify-center text-gray-400">
          Video preview area
        </div>
        <div class="p-4">
          <h2 class="font-semibold text-lg">Video Tour</h2>
          <p class="text-sm text-gray-500 mt-2">
            A short video showcase of local highlights and must-see attractions.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>