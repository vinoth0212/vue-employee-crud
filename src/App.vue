<script setup></script>

<template>
  <div class="flex bg-blue-700  text-white font-bold py-3 pl-4 justify-between">
  <div class="text-2xl">
    <h1>Employee CRUD</h1>
  </div>
  <div class="text-xl pr-4 flex gap-4">
    <router-link to="/" class="hover:text-blue-300">Home</router-link>
    <router-link to="/add" class="hover:text-blue-300">AddEmployee</router-link>
  </div>
  </div>
  
  <RouterView />
</template>

<style scoped></style>
