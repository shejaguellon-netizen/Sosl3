<template>
    <nav class="bg-green-800 text-white px-8 py-4 flex items-center justify-between shadow-lg w-full" >
        <img src="/src/assets/Visitrwanda.png" class="h-10 w-auto">
        
        <ul class="flex gap-8 text-sm font-medium w-full px-5 justify-end">
            <li><router-link to="/" class="hover:text-yellow-300">Home</router-link></li>
            <li><router-link to="/about" class="hover:text-yellow-300">About</router-link></li>
            <li><router-link to="/services" class="hover:text-yellow-300">Services</router-link></li>
            <li><router-link to="/place" class="hover:text-yellow-300">Places</router-link></li>
            
            <li class="relative group">
                <a href="#" class="hover:text-yellow-300">Gallery<span> v </span></a>
                <ul class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute bg-white text-green-900 rounded-2xl shadow-2xl w-52 top-full left-0 z-50 overflow-hidden transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-in-out border border-green-100">
                    <li><a href="#" class="block px-4 py-2 hover:bg-green-700 text-green-900">Images</a></li>
                    <li><a href="#" class="block px-4 py-2 hover:bg-green-700 text-green-900">Videos</a></li>
                </ul>
            </li>
             <li class="relative group">
                <a href="#" class="hover:text-yellow-300 flex gap-1">Destination<span> v </span></a>
                  <ul class="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute bg-white text-green-900 rounded-2xl shadow-2xl w-52 top-full left-0 z-50 overflow-hidden transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-in-out border border-green-100">
                    <li><a href="#" class="block px-4 py-2 hover:bg-green-700">Kigali City</a></li>
                    <li><a href="#" class="block px-4 py-2 hover:bg-green-700">Southern Province</a></li>
                     <li><a href="#" class="block px-4 py-2 hover:bg-green-700">Western Province</a></li>
                    <li><a href="#" class="block px-4 py-2 hover:bg-green-700">Northern Province</a></li>
                    <li><a href="#" class="block px-4 py-2 hover:bg-green-700">Eastern Province</a></li>
                </ul>
                </li>
            <li><router-link to="/contact" class="hover:text-yellow-300">Contact</router-link></li>
        </ul>
    </nav>
</template>