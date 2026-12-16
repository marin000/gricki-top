import { useEffect } from "react";
import { AccessibilityInfo, View } from "react-native";
import Animated, {
	Easing,
	interpolate,
	useAnimatedStyle,
	useSharedValue,
	withDelay,
	withTiming,
} from "react-native-reanimated";
import Svg, {
	Circle,
	Defs,
	G,
	LinearGradient,
	Path,
	Rect,
	Stop,
} from "react-native-svg";

import { theme } from "@/constants";

export type QuizFinaleVariant = "perfect" | "continue";

type QuizFinaleSceneProps = {
	variant: QuizFinaleVariant;
};

const CabinFrameOverlay = () => (
	<Svg
		width="100%"
		height="100%"
		viewBox="0 0 360 340"
		preserveAspectRatio="none"
		style={{ position: "absolute", inset: 0 }}
		pointerEvents="none"
	>
		<Path
			d="M0 0h360v340H0Z M22 26h316v288H22Z"
			fill="#2A241C"
			fillRule="evenodd"
		/>
		<Path
			d="M18 22h324v296H18Z M28 34h304v272H28Z"
			fill="#3D3428"
			fillRule="evenodd"
			opacity={0.95}
		/>
		<G stroke="#5A4C3A" strokeWidth={1.2} opacity={0.55}>
			<Path d="M8 70h8M8 120h8M8 180h8M8 240h8" />
			<Path d="M344 70h8M344 120h8M344 180h8M344 240h8" />
			<Path d="M60 8v10M140 8v10M220 8v10M300 8v10" />
			<Path d="M60 322v10M140 322v10M220 322v10M300 322v10" />
		</G>
		<Circle cx="30" cy="36" r="3.5" fill={theme.accent} opacity={0.85} />
		<Circle cx="330" cy="36" r="3.5" fill={theme.accent} opacity={0.85} />
		<Circle cx="30" cy="304" r="3.5" fill={theme.accent} opacity={0.85} />
		<Circle cx="330" cy="304" r="3.5" fill={theme.accent} opacity={0.85} />
		<Path
			d="M40 292h280"
			stroke="#174F78"
			strokeWidth={3}
			strokeLinecap="round"
			opacity={0.55}
		/>
	</Svg>
);

export const QuizFinaleScene = ({ variant }: QuizFinaleSceneProps) => {
	const ride = useSharedValue(0);
	const open = useSharedValue(0);

	useEffect(() => {
		let cancelled = false;

		void AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
			if (cancelled) {
				return;
			}

			if (reduceMotion) {
				ride.value = variant === "perfect" ? 1 : 0.72;
				open.value = variant === "perfect" ? 1 : 0;
				return;
			}

			if (variant === "perfect") {
				ride.value = 0;
				open.value = 0;
				ride.value = withTiming(1, {
					duration: 2200,
					easing: Easing.out(Easing.cubic),
				});
				open.value = withDelay(
					1700,
					withTiming(1, { duration: 950, easing: Easing.out(Easing.cubic) }),
				);
				return;
			}

			ride.value = 0;
			open.value = 0;
			ride.value = withTiming(0.72, {
				duration: 2400,
				easing: Easing.out(Easing.cubic),
			});
		});

		return () => {
			cancelled = true;
		};
	}, [open, ride, variant]);

	const worldStyle = useAnimatedStyle(() => {
		const y = interpolate(ride.value, [0, 1], [28, -64]);
		const scale = interpolate(ride.value, [0, 1], [1, 1.28]);
		return {
			transform: [{ translateY: y }, { scale }],
		};
	});

	const tiesStyle = useAnimatedStyle(() => {
		const shift = interpolate(ride.value, [0, 1], [0, 64]);
		const opacity = interpolate(open.value, [0, 0.55, 1], [0.55, 0.2, 0]);
		return {
			opacity,
			transform: [{ translateY: shift }],
		};
	});

	const railsStyle = useAnimatedStyle(() => ({
		opacity: interpolate(open.value, [0, 0.45, 1], [1, 0.35, 0]),
	}));

	const frameStyle = useAnimatedStyle(() => ({
		opacity: 1 - open.value,
		transform: [{ scale: 1 + open.value * 0.06 }],
	}));

	const windowStyle = useAnimatedStyle(() => {
		const inset = interpolate(open.value, [0, 1], [18, 0]);
		const top = interpolate(open.value, [0, 1], [22, 0]);
		return {
			left: inset,
			right: inset,
			top,
			bottom: top,
			borderRadius: interpolate(open.value, [0, 1], [6, 0]),
		};
	});

	if (variant === "perfect") {
		return (
			<View className="flex-1 items-center justify-center">
				<View className="h-[340px] w-full max-w-[380px] overflow-hidden rounded-2xl border border-line bg-ink-primary">
					<Animated.View
						style={[
							{
								position: "absolute",
								overflow: "hidden",
								backgroundColor: "#FFF9EB",
							},
							windowStyle,
						]}
					>
						<Animated.View style={[{ flex: 1 }, worldStyle]}>
							<Svg
								width="100%"
								height="100%"
								viewBox="0 0 360 340"
								preserveAspectRatio="xMidYMid slice"
							>
								<Defs>
									<LinearGradient id="upperSky" x1="0" y1="0" x2="0" y2="1">
										<Stop offset="0" stopColor="#6FA6D6" />
										<Stop offset="0.55" stopColor="#B9D3EA" />
										<Stop offset="1" stopColor="#DCE8EE" />
									</LinearGradient>
									<LinearGradient id="upperHills" x1="0" y1="0" x2="0" y2="1">
										<Stop offset="0" stopColor="#5C7F63" />
										<Stop offset="1" stopColor="#3E5F4A" />
									</LinearGradient>
								</Defs>
								<Rect width="360" height="340" fill="url(#upperSky)" />

								{/* Clouds */}
								<G fill="#FFFFFF" opacity={0.75}>
									<Circle cx="40" cy="38" r="14" />
									<Circle cx="62" cy="32" r="20" />
									<Circle cx="90" cy="40" r="15" />
									<Circle cx="190" cy="26" r="13" />
									<Circle cx="214" cy="22" r="18" />
									<Circle cx="244" cy="30" r="12" />
									<Circle cx="300" cy="64" r="16" />
									<Circle cx="326" cy="58" r="20" />
								</G>

								{/* Medvednica */}
								<Path
									d="M0 140 C30 134 60 138 90 130 S150 142 190 146 S250 150 290 158 S340 168 360 172 L360 196 L0 196 Z"
									fill="url(#upperHills)"
								/>
								<Path
									d="M0 162 C50 156 90 164 140 160 S230 168 300 176 L360 182 L360 200 L0 200 Z"
									fill="#46654F"
								/>
								<G fill="#4A6B50" opacity={0.8}>
									<Circle cx="24" cy="182" r="9" />
									<Circle cx="46" cy="184" r="10" />
									<Circle cx="88" cy="180" r="9" />
									<Circle cx="250" cy="184" r="9" />
									<Circle cx="292" cy="186" r="10" />
									<Circle cx="332" cy="188" r="9" />
								</G>

								{/* Distant town strip */}
								<G opacity={0.9}>
									<Path d="M236 192h22v10h-22ZM264 194h18v8h-18ZM286 190h28v12h-28Z" fill="#C9B79A" />
									<Path d="M288 190l12-7 12 7M240 192l7-5 7 5" fill="#B85A45" />
								</G>

								{/* St. Mark — distant */}
								<G transform="translate(118 72) scale(0.5)">
								{/* St. Mark — facade, gable, patterned roof */}
								<G>
									{/* facade */}
									<Path d="M160 250h56v66h-56Z" fill="#F2ECE0" />
									{/* portal */}
									<Path d="M178 276h20v40h-20Z" fill="#6B5642" />
									<Path d="M178 280c0-12 4-16 10-16s10 4 10 16" fill="#4A3A2C" />
									<Path d="M164 262h8v16h-8ZM204 262h8v16h-8Z" fill="#8EA9AE" />
									{/* gable */}
									<Path d="m178 250 10-14 10 14Z" fill="#F2ECE0" />
									{/* main roof (steep, patterned) */}
									<Path d="M154 250 L160 196 L216 196 L222 250 Z" fill="#F4EFDF" />
									<Path d="M154 250 L222 250 L222 240 L154 240 Z" fill="#C9462E" opacity={0.85} />
									{/* diamond band */}
									<G fill="#174F78" opacity={0.85}>
										<Path d="m162 244 6-6 6 6-6 6ZM176 244l6-6 6 6-6 6ZM190 244l6-6 6 6-6 6ZM204 244l6-6 6 6-6 6Z" />
									</G>
									<G fill="#C9462E" opacity={0.85}>
										<Path d="m162 214 6-6 6 6-6 6ZM176 214l6-6 6 6-6 6ZM190 214l6-6 6 6-6 6ZM204 214l6-6 6 6-6 6Z" />
										<Path d="m169 224 6-6 6 6-6 6ZM183 224l6-6 6 6-6 6ZM197 224l6-6 6 6-6 6Z" />
									</G>
									<G fill="#174F78" opacity={0.75}>
										<Path d="m169 204 6-6 6 6-6 6ZM183 204l6-6 6 6-6 6ZM197 204l6-6 6 6-6 6Z" />
										<Path d="m162 224 6-6 6 6-6 6ZM204 224l6-6 6 6-6 6Z" />
									</G>
									{/* ridge */}
									<Path d="M158 196h60" stroke="#8A6A44" strokeWidth={2} />
								</G>

								{/* St. Mark bell tower with onion dome */}
								<G>
									<Path d="M222 140h26v108h-26Z" fill="#E8E2D6" stroke="#B7AE9A" strokeWidth={0.8} />
									<Path d="M228 150h6v14h-6Z" fill="#6A7A82" />
									<Path d="M236 150h6v14h-6Z" fill="#6A7A82" />
									<Circle cx="235" cy="186" r="6" fill="#F4EFDF" stroke="#3A3A3A" strokeWidth={1} />
									<Path d="M235 186v-4M235 186h3" stroke="#3A3A3A" strokeWidth={1} />
									<Path d="M222 140h26v6h-26Z" fill="#CFC6B2" />
									{/* dome */}
									<Path
										d="M224 140c-1-10 4-20 11-20s12 10 11 20Z"
										fill="#4A5B4A"
									/>
									<Path d="M226 130c1-6 5-10 9-10s8 4 9 10Z" fill="#3A4A3A" />
									<Path d="M235 120v-12" stroke="#4A5B4A" strokeWidth={2} />
									<Circle cx="235" cy="104" r="2.5" fill="#D8A93E" />
								</G>

								</G>

								{/* Roofs */}
								<Rect x="0" y="212" width="360" height="130" fill="#6E3424" />
								<Path d="M-11 236 L25 236 L20 222 L-7 222 Z" fill="#E07B42" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-7 222 L20 222 L17 214 L-4 214 Z" fill="#B85A2E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-9 229L22 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M-7 222 L20 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M6 217h4v7h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M26 236 L61 236 L57 222 L31 222 Z" fill="#DA7040" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M31 222 L57 222 L54 214 L33 214 Z" fill="#AE5230" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M28 229L59 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M31 222 L57 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M38 217h4v7h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M63 236 L100 236 L96 222 L67 222 Z" fill="#DA7040" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M67 222 L96 222 L93 214 L70 214 Z" fill="#AE5230" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M65 229L98 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M67 222 L96 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M85 217h4v7h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M102 236 L139 236 L134 222 L106 222 Z" fill="#DA7040" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M106 222 L134 222 L131 214 L109 214 Z" fill="#AE5230" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M104 229L137 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M106 222 L134 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M141 236 L180 236 L176 222 L146 222 Z" fill="#D26534" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M146 222 L176 222 L173 214 L149 214 Z" fill="#A84A28" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M143 229L178 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M146 222 L176 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M165 217h4v7h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M258 236 L296 236 L291 222 L262 222 Z" fill="#D26534" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M262 222 L291 222 L288 214 L265 214 Z" fill="#A84A28" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M260 229L294 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M262 222 L291 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M277 217h4v7h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M297 236 L333 236 L329 222 L302 222 Z" fill="#E07B42" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M302 222 L329 222 L326 214 L304 214 Z" fill="#B85A2E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M300 229L331 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M302 222 L329 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M335 236 L376 236 L371 222 L340 222 Z" fill="#DA7040" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M340 222 L371 222 L368 214 L343 214 Z" fill="#AE5230" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M337 229L374 229" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M340 222 L371 222" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M352 217h4v7h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M-14 264 L36 264 L30 243 L-8 243 Z" fill="#D26534" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-8 243 L30 243 L26 230 L-4 230 Z" fill="#A84A28" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-10 250L32 250M-12 257L34 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M-8 243 L30 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M37 264 L92 264 L85 243 L44 243 Z" fill="#DA7040" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M44 243 L85 243 L81 230 L48 230 Z" fill="#AE5230" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M41 250L87 250M39 257L90 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M44 243 L85 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M60 234h5v10h-5Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M94 264 L149 264 L142 243 L100 243 Z" fill="#E07B42" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M100 243 L142 243 L138 230 L105 230 Z" fill="#B85A2E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M98 250L144 250M96 257L147 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M100 243 L142 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M118 234h5v10h-5Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M151 264 L198 264 L193 243 L157 243 Z" fill="#C9552E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M157 243 L193 243 L189 230 L161 230 Z" fill="#9C3E22" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M155 250L195 250M153 257L197 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M157 243 L193 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M181 234h4v10h-4Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M200 264 L254 264 L247 243 L206 243 Z" fill="#E58E52" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M206 243 L247 243 L243 230 L210 230 Z" fill="#BD6535" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M204 250L250 250M202 257L252 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M206 243 L247 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M223 234h5v10h-5Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M256 264 L315 264 L308 243 L263 243 Z" fill="#E07B42" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M263 243 L308 243 L303 230 L268 230 Z" fill="#B85A2E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M261 250L310 250M258 257L312 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M263 243 L308 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M317 264 L370 264 L364 243 L324 243 Z" fill="#E07B42" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M324 243 L364 243 L360 230 L328 230 Z" fill="#B85A2E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M322 250L366 250M320 257L368 257" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M324 243 L364 243" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M346 234h5v10h-5Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M-25 302 L50 302 L41 275 L-16 275 Z" fill="#E58E52" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-16 275 L41 275 L35 258 L-10 258 Z" fill="#BD6535" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-18 282L43 282M-20 288L46 288M-23 295L48 295" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M-16 275 L41 275" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M52 302 L130 302 L120 275 L61 275 Z" fill="#E58E52" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M61 275 L120 275 L114 258 L67 258 Z" fill="#BD6535" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M59 282L123 282M57 288L125 288M54 295L127 295" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M61 275 L120 275" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M78 263h7v13h-7Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M92 294v-9h12v9Z" fill="#F4EFDF" /><Path d="M91 284l8 -4l8 4Z" fill="#BD6535" />
								<Path d="M131 302 L193 302 L185 275 L138 275 Z" fill="#C9552E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M138 275 L185 275 L180 258 L143 258 Z" fill="#9C3E22" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M137 282L187 282M135 288L189 288M133 295L191 295" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M138 275 L185 275" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M150 294v-9h10v9Z" fill="#F4EFDF" /><Path d="M149 284l7 -4l7 4Z" fill="#9C3E22" />
								<Path d="M195 302 L257 302 L250 275 L202 275 Z" fill="#D26534" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M202 275 L250 275 L245 258 L207 258 Z" fill="#A84A28" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M200 282L252 282M198 288L253 288M197 295L255 295" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M202 275 L250 275" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M259 302 L324 302 L317 275 L267 275 Z" fill="#E58E52" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M267 275 L317 275 L311 258 L272 258 Z" fill="#BD6535" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M265 282L318 282M263 288L320 288M261 295L322 295" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M267 275 L317 275" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M280 294v-9h11v9Z" fill="#F4EFDF" /><Path d="M279 284l7 -4l7 4Z" fill="#BD6535" />
								<Path d="M326 302 L385 302 L378 275 L333 275 Z" fill="#D26534" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M333 275 L378 275 L373 258 L337 258 Z" fill="#A84A28" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M331 282L380 282M329 288L382 288M327 295L383 295" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M333 275 L378 275" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M361 263h5v13h-5Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M346 294v-9h10v9Z" fill="#F4EFDF" /><Path d="M345 284l6 -4l6 4Z" fill="#A84A28" />
								<Path d="M-16 354 L76 354 L65 317 L-5 317 Z" fill="#E58E52" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-5 317 L65 317 L57 294 L3 294 Z" fill="#BD6535" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M-7 323L67 323M-8 329L68 329M-10 335L70 335M-12 342L72 342M-14 348L74 348" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M-5 317 L65 317" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M78 354 L169 354 L158 317 L89 317 Z" fill="#E07B42" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M89 317 L158 317 L151 294 L96 294 Z" fill="#B85A2E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M87 323L160 323M85 329L162 329M83 335L164 335M81 342L166 342M80 348L168 348" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M89 317 L158 317" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M133 301h8v18h-8Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M172 354 L262 354 L251 317 L183 317 Z" fill="#C9552E" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M183 317 L251 317 L244 294 L190 294 Z" fill="#9C3E22" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M181 323L253 323M179 329L255 329M177 335L256 335M175 342L258 342M174 348L260 348" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M183 317 L251 317" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M202 301h8v18h-8Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M263 354 L338 354 L329 317 L272 317 Z" fill="#D26534" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M272 317 L329 317 L323 294 L278 294 Z" fill="#A84A28" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M270 323L331 323M269 329L332 329M267 335L334 335M266 342L335 342M264 348L337 348" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M272 317 L329 317" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M288 301h7v18h-7Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M339 354 L429 354 L419 317 L350 317 Z" fill="#DA7040" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M350 317 L419 317 L411 294 L357 294 Z" fill="#AE5230" stroke="#7C3322" strokeWidth={0.8} />
								<Path d="M348 323L420 323M346 329L422 329M345 335L424 335M343 342L426 342M341 348L428 348" stroke="#7C3322" strokeWidth={0.7} opacity={0.5} />
								<Path d="M350 317 L419 317" stroke="#F2B27A" strokeWidth={1.2} opacity={0.8} />
								<Path d="M378 301h8v18h-8Z" fill="#8A5A44" stroke="#5A3626" strokeWidth={0.6} />
								<Path d="M389 343v-12h14v12Z" fill="#F4EFDF" /><Path d="M388 330l9 -6l9 6Z" fill="#AE5230" />
								{/* Street leading to the church */}
								<Path d="M201 230 L216 230 L236 340 L146 340 Z" fill="#CFC8B4" />
								<Path d="M201 230 L204 230 L176 340 L146 340 Z" fill="#B3AC99" opacity={0.7} />
								<Path d="M208 232 L209 232 L200 340 L198 340 Z" fill="#E6E0CE" opacity={0.6} />
								<G fill="#3A3A3A" opacity={0.75}><Circle cx="200" cy="296" r="1.7" /><Circle cx="214" cy="314" r="2" /><Circle cx="188" cy="326" r="2" /></G>

								{/* St. Catherine — white tower + green copper spire */}
								<G>
									<Path d="M112 168h44v172h-44Z" fill="#F2E4DC" stroke="#CBBBAE" strokeWidth={0.8} />
									{/* belfry arch */}
									<Path d="M124 232c0-14 4-20 10-20s10 6 10 20v26h-20Z" fill="#4A3A34" />
									<Path d="M127 234h14v22h-14Z" fill="#6B5A4C" opacity={0.7} />
									{/* cornices */}
									<Path d="M110 168h48v8h-48Z" fill="#E4D2C4" />
									<Path d="M112 284h44v6h-44Z" fill="#E4D2C4" />
									<Path d="M118 296h32v6h-32Z" fill="#D9C6B8" opacity={0.8} />
									{/* gable below spire */}
									<Path d="m112 168 22-30 22 30Z" fill="#F2E4DC" stroke="#CBBBAE" strokeWidth={0.8} />
									<Path d="M128 160c0-6 3-9 6-9s6 3 6 9v8h-12Z" fill="#D7C6B8" />
									{/* green copper spire */}
									<Path d="M108 168 L134 36 L160 168 Z" fill="#6FA98C" />
									<Path d="M134 36 L160 168 L136 168 Z" fill="#5A9378" />
									<Path d="M134 36v-24" stroke="#4A5B4A" strokeWidth={2} />
									<Path d="M130 20h8" stroke="#4A5B4A" strokeWidth={2} />
									<Circle cx="134" cy="10" r="2.5" fill="#D8A93E" />
									{/* spire edge highlights */}
									<Path d="M134 36 L120 168" stroke="#8AC2A8" strokeWidth={1.2} opacity={0.7} />
								</G>

							</Svg>

							{/* Rails fade as the cabin opens onto the view */}
							<Animated.View
								style={[
									{
										position: "absolute",
										left: 0,
										right: 0,
										bottom: 0,
										top: 0,
									},
									railsStyle,
								]}
								pointerEvents="none"
							>
								<Svg
									width="100%"
									height="100%"
									viewBox="0 0 360 340"
									preserveAspectRatio="xMidYMid slice"
								>
									<Path
										d="M70 340 L160 210 L200 210 L290 340 Z"
										fill="#2A241C"
										opacity={0.28}
									/>
									<Path
										d="M88 340 L172 218"
										stroke="#F4EFDF"
										strokeWidth={3}
										strokeLinecap="round"
										opacity={0.75}
									/>
									<Path
										d="M272 340 L188 218"
										stroke="#F4EFDF"
										strokeWidth={3}
										strokeLinecap="round"
										opacity={0.75}
									/>
								</Svg>
							</Animated.View>

							<Animated.View
								style={[
									{
										position: "absolute",
										left: 0,
										right: 0,
										bottom: -16,
										height: 200,
									},
									tiesStyle,
								]}
								pointerEvents="none"
							>
								<Svg width="100%" height="100%" viewBox="0 0 360 200">
									<G stroke="#F4EFDF" strokeWidth={2} opacity={0.45}>
										<Path d="M100 16 H260" />
										<Path d="M88 48 H272" />
										<Path d="M72 86 H288" />
										<Path d="M54 128 H306" />
										<Path d="M36 172 H324" />
									</G>
								</Svg>
							</Animated.View>
						</Animated.View>
					</Animated.View>

					<Animated.View
						style={[{ position: "absolute", inset: 0 }, frameStyle]}
						pointerEvents="none"
					>
						<CabinFrameOverlay />
					</Animated.View>

				</View>
			</View>
		);
	}

	return (
		<View className="flex-1 items-center justify-center">
			<View className="h-[340px] w-full max-w-[380px] overflow-hidden rounded-2xl border border-line bg-ink-primary">
				<View className="absolute inset-x-[18px] inset-y-[22px] overflow-hidden rounded-md bg-cream">
					<Animated.View style={[{ flex: 1 }, worldStyle]}>
						<Svg
							width="100%"
							height="100%"
							viewBox="0 0 324 300"
							preserveAspectRatio="xMidYMid slice"
						>
							<Defs>
								<LinearGradient id="cabinSky" x1="0" y1="0" x2="0" y2="1">
									<Stop offset="0" stopColor="#AFC3CC" />
									<Stop offset="0.42" stopColor="#E4EBEC" />
									<Stop offset="1" stopColor="#D9CFB4" />
								</LinearGradient>
							</Defs>
							<Rect width="324" height="300" fill="url(#cabinSky)" />
							<G fill="#FAF6E9" opacity={0.45}>
								<Circle cx="56" cy="36" r="12" />
								<Circle cx="72" cy="34" r="16" />
								<Circle cx="240" cy="30" r="11" />
								<Circle cx="256" cy="28" r="15" />
							</G>

							<Path
								d="M0 168 C70 150 120 140 162 128 S230 108 324 98 L324 300 L0 300 Z"
								fill="#9AAD8C"
								opacity={0.55}
							/>
							<Path
								d="M0 196 C80 176 130 164 170 150 S250 122 324 118 L324 300 L0 300 Z"
								fill="#B7A980"
								opacity={0.8}
							/>

							<G>
								<Path d="m134 88 28-34 28 34Z" fill={theme.tint} />
								<Path d="M158 54V42h8v12M154 42h16" fill={theme.tintDark} />
								<Path
									d="M162 42V32m1 2h16l-4 5 4 5h-16"
									fill={theme.accent}
									stroke={theme.accent}
								/>
								<Path
									d="M138 88h48v78h-48Z"
									fill="#E3D2AE"
									stroke={theme.tint}
									strokeWidth={1.5}
								/>
								<Path d="M148 98h28v58h-28Z" fill={theme.tint} opacity={0.88} />
								<Path d="M156 106h12v18h-12Z" fill="#8EA9AE" />
								<Path d="M156 136h12v20h-12Z" fill="#8EA9AE" />
								<Path
									d="M138 112h7M179 112h7M138 136h7M179 136h7"
									stroke={theme.accent}
									strokeWidth={1.4}
								/>
							</G>

							<Path
								d="M54 300 L150 170 L174 170 L270 300 Z"
								fill="#8A7A5C"
								opacity={0.55}
							/>
							<Path
								d="M72 300 L156 176"
								stroke={theme.tint}
								strokeWidth={3}
								strokeLinecap="round"
							/>
							<Path
								d="M252 300 L168 176"
								stroke={theme.tint}
								strokeWidth={3}
								strokeLinecap="round"
							/>
							<Path
								d="M84 300 L158 180"
								stroke={theme.tintDark}
								strokeWidth={1.4}
								opacity={0.5}
							/>
							<Path
								d="M240 300 L166 180"
								stroke={theme.tintDark}
								strokeWidth={1.4}
								opacity={0.5}
							/>
						</Svg>

						<Animated.View
							style={[
								{
									position: "absolute",
									left: 0,
									right: 0,
									bottom: -20,
									height: 220,
								},
								tiesStyle,
							]}
							pointerEvents="none"
						>
							<Svg width="100%" height="100%" viewBox="0 0 324 220">
								<G stroke={theme.accent} strokeWidth={2} opacity={0.55}>
									<Path d="M86 20 H238" />
									<Path d="M78 48 H246" />
									<Path d="M68 78 H256" />
									<Path d="M56 112 H268" />
									<Path d="M42 150 H282" />
									<Path d="M28 190 H296" />
								</G>
							</Svg>
						</Animated.View>
					</Animated.View>
				</View>

				<CabinFrameOverlay />
			</View>
		</View>
	);
};
