<script setup>
import { computed } from "vue";
import { addClick } from "../stores/clickHistory.js";
import {
	BOARD_SIZE,
	getSquareClasses,
	indexToNotation,
} from "../utils/chess.js";

function handleClick(index) {
	const notation = indexToNotation(index);
	addClick(notation);
}

const totalSquares = computed(() => BOARD_SIZE * BOARD_SIZE);
</script>

<template>
	<!-- 8x8 chess board grid with responsive sizing -->
	<div
		class="grid grid-cols-8 portrait:w-full portrait:max-w-full landscape:h-full landscape:max-h-full aspect-square">
		<button v-for="index in totalSquares" :key="index - 1" @click="handleClick(index - 1)"
			:class="getSquareClasses(index - 1)"
			class="flex justify-center items-center focus:bg-blue-500 hover:brightness-110 border-0 outline-none aspect-square transition-all">
		</button>
	</div>
</template>
