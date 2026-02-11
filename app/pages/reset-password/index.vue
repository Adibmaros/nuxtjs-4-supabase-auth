<script setup lang="ts">
const supabase = useSupabaseClient();
const router = useRouter();

const password = ref("");
const confirmPassword = ref("");
const loading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const handleResetPassword = async () => {
  errorMessage.value = "";
  successMessage.value = "";

  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Password tidak cocok!";
    return;
  }

  if (password.value.length < 6) {
    errorMessage.value = "Password minimal 6 karakter!";
    return;
  }

  loading.value = true;

  try {
    const { error } = await supabase.auth.updateUser({
      password: password.value,
    });

    if (error) {
      errorMessage.value = error.message;
    } else {
      successMessage.value = "Password berhasil diubah! Mengalihkan ke dashboard...";
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    }
  } catch (err: any) {
    errorMessage.value = err.message || "Terjadi kesalahan";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div class="w-full max-w-md">
      <div class="bg-white rounded-lg shadow-md p-8">
        <h1 class="text-2xl font-bold text-center text-gray-800 mb-6">Reset Password</h1>

        <!-- Error Message -->
        <div v-if="errorMessage" class="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ errorMessage }}
        </div>

        <!-- Success Message -->
        <div v-if="successMessage" class="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {{ successMessage }}
        </div>

        <form @submit.prevent="handleResetPassword" class="space-y-4">
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password Baru</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Minimal 6 karakter"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            />
          </div>

          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password Baru</label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="Ulangi password"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            />
          </div>

          <button type="submit" :disabled="loading" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="loading">Menyimpan...</span>
            <span v-else>Simpan Password Baru</span>
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-gray-600">
          <NuxtLink to="/login" class="text-blue-600 hover:underline font-medium">Kembali ke Login</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
