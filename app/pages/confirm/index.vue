<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const supabase = useSupabaseClient();

const loading = ref(true);
const errorMessage = ref("");
const successMessage = ref("");

onMounted(async () => {
  try {
    // Handle hash fragment for auth callback
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get("access_token");
    const refreshToken = hashParams.get("refresh_token");
    const type = hashParams.get("type");

    if (accessToken && refreshToken) {
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (error) {
        errorMessage.value = error.message;
      } else {
        if (type === "recovery") {
          successMessage.value = "Link valid! Anda akan diarahkan untuk mengatur password baru.";
          setTimeout(() => {
            router.push("/reset-password");
          }, 2000);
        } else {
          successMessage.value = "Email berhasil diverifikasi! Mengalihkan ke dashboard...";
          setTimeout(() => {
            router.push("/dashboard");
          }, 2000);
        }
      }
    } else {
      // Check for error in query params
      const error = route.query.error as string;
      const errorDescription = route.query.error_description as string;

      if (error) {
        errorMessage.value = errorDescription || error;
      } else {
        errorMessage.value = "Link konfirmasi tidak valid atau sudah kadaluarsa.";
      }
    }
  } catch (err: any) {
    errorMessage.value = err.message || "Terjadi kesalahan";
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div class="w-full max-w-md">
      <div class="bg-white rounded-lg shadow-md p-8 text-center">
        <h1 class="text-2xl font-bold text-gray-800 mb-6">Konfirmasi Email</h1>

        <!-- Loading -->
        <div v-if="loading" class="space-y-4">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p class="text-gray-600">Memverifikasi...</p>
        </div>

        <!-- Error Message -->
        <div v-else-if="errorMessage" class="space-y-4">
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
          <p class="text-red-600">{{ errorMessage }}</p>
          <NuxtLink to="/login" class="inline-block mt-4 text-blue-600 hover:underline"> Kembali ke Login </NuxtLink>
        </div>

        <!-- Success Message -->
        <div v-else-if="successMessage" class="space-y-4">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <p class="text-green-600">{{ successMessage }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
