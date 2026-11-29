/** Challenge entry opens this long before noon. */
export const TIMING_WINDOW_MS = 60_000;
/** Challenge entry closes this long before noon (last N seconds locked). */
export const TIMING_ENTRY_CLOSE_MS = 10_000;
/** Armed challenge modal expires this long after noon without a tap. */
export const TIMING_MODAL_EXPIRE_MS = 20_000;

export const msUntil = (targetMs: number, nowMs: number): number =>
	targetMs - nowMs;

export type CountdownParts = {
	hours: string;
	minutes: string;
	seconds: string;
	totalSeconds: number;
};

const pad = (value: number) => value.toString().padStart(2, "0");

export const getCountdownParts = (remainingMs: number): CountdownParts => {
	const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;
	return {
		hours: pad(hours),
		minutes: pad(minutes),
		seconds: pad(seconds),
		totalSeconds,
	};
};

export const formatCountdown = (remainingMs: number): string => {
	const { hours, minutes, seconds, totalSeconds } =
		getCountdownParts(remainingMs);
	if (totalSeconds >= 3600) {
		return `${hours}:${minutes}:${seconds}`;
	}
	return `${minutes}:${seconds}`;
};

export const formatDeltaLabel = (deltaMs: number): string => {
	if (deltaMs === 0) {
		return "točno";
	}
	const seconds = (Math.abs(deltaMs) / 1000).toFixed(2).replace(".", ",");
	return deltaMs < 0 ? `${seconds} s prerano` : `${seconds} s prekasno`;
};

export const isInsideTimingWindow = (
	nowMs: number,
	noonMs: number,
	windowMs = TIMING_WINDOW_MS,
): boolean => {
	return Math.abs(nowMs - noonMs) <= windowMs;
};

/** Entry window: [noon − windowMs, noon − closeMs]. */
export const isInsideChallengeEntryWindow = (
	nowMs: number,
	noonMs: number,
	windowMs = TIMING_WINDOW_MS,
	closeMs = TIMING_ENTRY_CLOSE_MS,
): boolean => {
	return nowMs >= noonMs - windowMs && nowMs <= noonMs - closeMs;
};

export const hasPassedNoon = (nowMs: number, noonMs: number): boolean =>
	nowMs >= noonMs;

/** Countdown target: today's noon if still ahead, otherwise the next future noon. */
export const resolveCountdownTargetMs = (
	nowMs: number,
	todayNoonMs: number | null,
	nextNoonMs: number | null,
): number | null => {
	if (todayNoonMs != null && nowMs < todayNoonMs) {
		return todayNoonMs;
	}
	if (nextNoonMs != null && nextNoonMs > nowMs) {
		return nextNoonMs;
	}
	return null;
};
