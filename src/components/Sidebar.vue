<template>
  <div class="flex-1 bg-white shadow-lg p-6 border-l max-h-full overflow-auto">
    <div class="mb-4">
      <h2 class="mb-2 font-bold text-xl">Click History</h2>
      <p class="text-gray-600 text-sm">{{ clickHistory.length }} clicks</p>
    </div>

    <div v-if="clickHistory.length === 0" class="py-8 text-center">
      <p class="text-gray-500 text-sm">Click squares to see history</p>
    </div>

    <div v-else class="space-y-2">
      <div v-for="click in clickHistory" :key="click.timestamp"
        class="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
        <div class="flex items-center space-x-3">
          <span class="flex justify-center items-center bg-blue-600 rounded-full w-6 h-6 font-bold text-white text-xs">
            {{ click.order }}
          </span>
          <span class="font-mono font-semibold text-lg">{{ click.notation }}</span>
        </div>
      </div>

      <div class="mt-4 pt-4 border-t">
        <button @click="clearHistory"
          class="bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg w-full text-red-700 transition-colors">
          Clear All
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { clearHistory, clickHistory } from "../stores/clickHistory.js";
</script>