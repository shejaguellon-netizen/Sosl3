<template>
    <footer class="bg-green-800 text-white px-8 py-10 mt-10">

        <!-- this is footer -->
         <div class="flex flex-wrap justify-between gap-8">
        <div>
            <h3 class="text-yellow-300 font-bold text-ig mt-3">TEMBERA U RWANDA</h3>
            <p class="text-sm text-green-200">Discover the beauty of a land of a thousand hills</p>
</div>

        
        <!-- Quick link -->
         <div>
            <h3 class="text-yellow-300 font-bold text-lg mb-3">Quick links</h3>
            <ul class="text-sm text-green-200">
                <li><RouterLink to="/" class="hover:text-yellow-300">Home</RouterLink></li>
                <li><RouterLink to="/about" class="hover:text-yellow-300">About</RouterLink></li>
                <li><RouterLink to="/gallery" class="hover:text-yellow-300">Gallery</RouterLink></li>
                <li><RouterLink to="/service" class="hover:text-yellow-300">Service</RouterLink></li>
                <li><RouterLink to="/contact" class="hover:text-yellow-300">Contact</RouterLink></li>
            </ul>
         </div>
         <div>
            <h3 class="text-yellow-300 font-bold text-lg mb-3">Destination</h3>
            <ul class="text-sm text-green-200">
                <li><RouterLink to="/about" class="hover:text-yellow-300">Northern</RouterLink></li>
                <li><RouterLink to="/about" class="hover:text-yellow-300">Southern</RouterLink></li>
                <li><RouterLink to="/about" class="hover:text-yellow-300">Eastern</RouterLink></li>
                <li><RouterLink to="/about" class="hover:text-yellow-300">Western</RouterLink></li>
                <li><RouterLink to="/about" class="hover:text-yellow-300">Kigali</RouterLink></li>
            </ul>
         </div>
         <div>
         <h3 class="text-yellow-300 font-bold text-lg mb-3">Contact info</h3>
         <ul class="space-y-2">
            <li>Ahantunyaburanga@gmail.com</li>
            <li>0781234567</li>
            <li>kagugu kigali rwanda</li>
         </ul>
</div>
      </div>

<!-- copyright -->
<div class="border-t TEXT-SM PX-2 PY-2">
    <p class="text-center">&copy;2026 Sheja Guellon VISIT RWANDA</p>
</div>

    </footer>
    </template>