/**
 * Chess board utilities and constants
 * Provides reusable functions for chess notation and board calculations
 */

// Board configuration constants
export const BOARD_SIZE = 8;
export const ASCII_LOWERCASE_A = 97;

/**
 * Converts a board index (0-63) to chess notation (e.g., "a1", "h8")
 * @param {number} index - Board position index (0 = a8, 63 = h1)
 * @returns {string} Chess notation (file + rank)
 */
export function indexToNotation(index) {
	const row = Math.floor(index / BOARD_SIZE);
	const col = index % BOARD_SIZE;
	const file = String.fromCharCode(ASCII_LOWERCASE_A + col);
	const rank = BOARD_SIZE - row;
	return `${file}${rank}`;
}

/**
 * Determines if a square should be light or dark colored
 * @param {number} index - Board position index
 * @returns {boolean} True if square should be light colored
 */
export function isLightSquare(index) {
	const row = Math.floor(index / BOARD_SIZE);
	const col = index % BOARD_SIZE;
	return (row + col) % 2 === 0;
}

/**
 * Generates CSS classes for a chess square
 * @param {number} index - Board position index
 * @returns {string} CSS classes for the square
 */
export function getSquareClasses(index) {
	const isLight = isLightSquare(index);

	if (isLight) {
		return "bg-amber-100 hover:bg-amber-200";
	} else {
		return "bg-amber-800 hover:bg-amber-900";
	}
}
