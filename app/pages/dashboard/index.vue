<script setup lang="ts">
import type { Profile } from "~/types/database.types";

definePageMeta({
  middleware: "auth",
});

const user = useSupabaseUser();
const client = useSupabaseClient();
const { data: profile, pending, refresh } = await useFetch<Profile>("/api/profile");

const isEditing = ref(false);
const editName = ref("");
const saving = ref(false);

const startEdit = () => {
  editName.value = profile.value?.name || "";
  isEditing.value = true;
};

const cancelEdit = () => {
  isEditing.value = false;
  editName.value = "";
};

const saveProfile = async () => {
  if (!editName.value.trim()) return;

  saving.value = true;
  try {
    await $fetch("/api/profile", {
      method: "PUT",
      body: { name: editName.value.trim() },
    });
    await refresh();
    isEditing.value = false;
  } catch (error: any) {
    alert("Gagal menyimpan: " + error.message);
  } finally {
    saving.value = false;
  }
};

const logout = async () => {
  await client.auth.signOut();
  navigateTo("/login");
};
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold text-gray-800">Dashboard</h1>
        <button @click="logout" class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition">Logout</button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-4xl mx-auto px-4 py-8">
      <!-- Welcome Card -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">Selamat Datang!</h2>
        <p class="text-gray-600">Anda telah berhasil login ke aplikasi.</p>
      </div>

      <!-- Profile Card -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-semibold text-gray-800">Profil Anda</h2>
          <button v-if="!isEditing" @click="startEdit" class="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit Profil</button>
        </div>

        <div v-if="pending" class="animate-pulse space-y-3">
          <div class="h-4 bg-gray-200 rounded w-1/2"></div>
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>

        <div v-else-if="user" class="space-y-4">
          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-500 mb-1">Email</label>
            <p class="text-gray-800">{{ user.email }}</p>
          </div>

          <!-- Name -->
          <div>
            <label class="block text-sm font-medium text-gray-500 mb-1">Nama</label>
            <div v-if="isEditing" class="flex gap-2">
              <input v-model="editName" type="text" placeholder="Masukkan nama" class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" />
              <button @click="saveProfile" :disabled="saving" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg disabled:opacity-50">
                {{ saving ? "Menyimpan..." : "Simpan" }}
              </button>
              <button @click="cancelEdit" class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg">Batal</button>
            </div>
            <p v-else class="text-gray-800">{{ profile?.name || "Belum diisi" }}</p>
          </div>

          <!-- User ID -->
          <div>
            <label class="block text-sm font-medium text-gray-500 mb-1">User ID</label>
            <p class="text-gray-600 text-sm font-mono bg-gray-50 px-3 py-2 rounded">{{ user.id }}</p>
          </div>

          <!-- Created At -->
          <div v-if="user.created_at">
            <label class="block text-sm font-medium text-gray-500 mb-1">Bergabung Sejak</label>
            <p class="text-gray-800">{{ new Date(user.created_at).toLocaleDateString("id-ID", { dateStyle: "long" }) }}</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
