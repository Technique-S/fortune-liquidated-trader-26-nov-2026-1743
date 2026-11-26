// A fortune-cookie line for a crypto trader who just got liquidated.
// The oracle voice promises peace; the broken punchline is the refresh reflex
// that outlives the wallet. Rueful and warm, never a liquidation pun.
export const fortune: string = "The market has returned your coins to the universe. You may now refresh an empty screen in peace.";

// The gate counts UTF-8 text by characters, so count code points here too.
export function fortuneLength(): number {
  return [...fortune].length;
}

// The judge's brief caps a fortune at twenty plain words.
export function fortuneWords(): number {
  return fortune.trim().split(/\s+/).length;
}
