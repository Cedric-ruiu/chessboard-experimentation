<script setup>
import ChessBoard from "./components/ChessBoard.vue";
import Sidebar from "./components/Sidebar.vue";
</script>

<template>
  <div class="flex landscape:flex-row portrait:flex-col w-screen h-screen">
    <ChessBoard />
    <Sidebar />
  </div>
</template>
