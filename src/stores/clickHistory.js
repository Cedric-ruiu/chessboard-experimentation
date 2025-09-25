import { computed, ref } from "vue";

/**
 * Click history store for chess board interactions
 * Tracks chronological order of square clicks with timestamps
 */

// Reactive array storing all clicks in chronological order
export const clickHistory = ref([]);

/**
 * Adds a new click to the history
 * @param {string} notation - Chess notation (e.g., "e4", "a1")
 */
export function addClick(notation) {
	const click = {
		notation,
		timestamp: Date.now(),
		order: clickHistory.value.length + 1,
	};
	clickHistory.value.push(click);
}

/**
 * Clears all click history
 * Resets the array to empty state
 */
export function clearHistory() {
	clickHistory.value = [];
}

/**
 * Computed property that returns the most recent click
 * @returns {Object|null} Last click object or null if no clicks
 */
export const lastClick = computed(() => {
	return clickHistory.value[clickHistory.value.length - 1] || null;
});
