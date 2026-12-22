let aiSession = 0;

/** Start a new AI turn and invalidate any in-flight search from an earlier turn. */
export function beginAiSession(): number {
  aiSession += 1;
  return aiSession;
}

/** Drop pending AI timeouts and searches when the match ends or battle state resets. */
export function cancelAiSession(): void {
  aiSession += 1;
}

export function isAiSessionActive(session: number): boolean {
  return session === aiSession;
}
