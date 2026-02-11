<script setup lang="ts">
const user = useSupabaseUser();

// Redirect to dashboard if already logged in
watchEffect(() => {
  if (user.value) {
    navigateTo("/dashboard");
  }
});
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-16">
      <!-- Header -->
      <header class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Nuxt + Supabase Auth</h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">Aplikasi starter dengan autentikasi Supabase, Prisma ORM, dan Tailwind CSS</p>
      </header>

      <!-- Features -->
      <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
        <div class="bg-white rounded-xl shadow-md p-6 text-center">
          <div class="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-800 mb-2">Supabase Auth</h3>
          <p class="text-gray-600 text-sm">Autentikasi lengkap dengan email/password, termasuk verifikasi email</p>
        </div>

        <div class="bg-white rounded-xl shadow-md p-6 text-center">
          <div class="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-800 mb-2">Prisma ORM</h3>
          <p class="text-gray-600 text-sm">Database type-safe dengan Prisma untuk manajemen data user</p>
        </div>

        <div class="bg-white rounded-xl shadow-md p-6 text-center">
          <div class="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-800 mb-2">Protected Routes</h3>
          <p class="text-gray-600 text-sm">Middleware untuk melindungi halaman yang membutuhkan autentikasi</p>
        </div>
      </div>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <NuxtLink to="/login" class="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition text-center"> Login </NuxtLink>
        <NuxtLink to="/register" class="px-8 py-3 bg-white hover:bg-gray-50 text-gray-800 font-medium rounded-lg shadow-md border border-gray-200 transition text-center"> Daftar Sekarang </NuxtLink>
      </div>

      <!-- Footer -->
      <footer class="mt-20 text-center text-gray-500 text-sm">
        <p>Dibangun dengan Nuxt 4, Supabase, Prisma, dan Tailwind CSS</p>
      </footer>
    </div>
  </div>
</template>
