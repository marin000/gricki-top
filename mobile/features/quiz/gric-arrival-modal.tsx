import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	FlatList,
	Image,
	Modal,
	type NativeScrollEvent,
	type NativeSyntheticEvent,
	Pressable,
	Text,
	useWindowDimensions,
	View,
} from "react-native";

import {
	GRIC_ARRIVAL_SLIDES,
	type GricArrivalSlide,
} from "./gric-arrival-slides";

type GricArrivalModalProps = {
	visible: boolean;
	onClose: () => void;
};

export const GricArrivalModal = ({
	visible,
	onClose,
}: GricArrivalModalProps) => {
	const { t } = useTranslation();
	const { width: screenWidth, height: screenHeight } = useWindowDimensions();
	const [index, setIndex] = useState(0);
	const listRef = useRef<FlatList<GricArrivalSlide>>(null);

	const slide = GRIC_ARRIVAL_SLIDES[index] ?? GRIC_ARRIVAL_SLIDES[0];

	useEffect(() => {
		if (!visible) {
			return;
		}
		setIndex(0);
		requestAnimationFrame(() => {
			listRef.current?.scrollToOffset({ offset: 0, animated: false });
		});
	}, [visible]);

	const onMomentumScrollEnd = (
		event: NativeSyntheticEvent<NativeScrollEvent>,
	) => {
		const next = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
		if (next >= 0 && next < GRIC_ARRIVAL_SLIDES.length) {
			setIndex(next);
		}
	};

	const renderItem = ({ item }: { item: GricArrivalSlide }) => (
		<View style={{ width: screenWidth, height: screenHeight }}>
			<Image
				source={item.source}
				style={{ width: screenWidth, height: screenHeight }}
				resizeMode="cover"
				accessibilityLabel={t(item.titleKey)}
			/>
		</View>
	);

	return (
		<Modal
			visible={visible}
			animationType="fade"
			presentationStyle="fullScreen"
			onRequestClose={onClose}
		>
			<View className="flex-1 bg-ink-primary">
				<FlatList
					ref={listRef}
					data={GRIC_ARRIVAL_SLIDES}
					keyExtractor={(item) => item.id}
					renderItem={renderItem}
					horizontal
					pagingEnabled
					showsHorizontalScrollIndicator={false}
					bounces={false}
					onMomentumScrollEnd={onMomentumScrollEnd}
					getItemLayout={(_, itemIndex) => ({
						length: screenWidth,
						offset: screenWidth * itemIndex,
						index: itemIndex,
					})}
				/>

				<View className="absolute inset-x-0 top-0 z-10 px-5 pt-14">
					<View className="flex-row items-center justify-between">
						<View className="mr-3 flex-1">
							<Text className="font-body-semibold text-[10px] uppercase tracking-[0.17em] text-cream">
								{t("quiz.arrival.eyebrow")}
							</Text>
							<Text className="mt-1 font-display text-2xl text-cream">
								{t("quiz.arrival.title")}
							</Text>
						</View>
						<Pressable
							accessibilityRole="button"
							onPress={onClose}
							className="h-10 w-10 items-center justify-center rounded-full border border-cream/40"
						>
							<Text className="font-display text-2xl text-cream">×</Text>
						</Pressable>
					</View>
				</View>

				<View className="absolute inset-x-0 bottom-0 bg-ink-primary/70 px-5 pb-12 pt-5">
					<View className="mb-3 flex-row items-center gap-2">
						{GRIC_ARRIVAL_SLIDES.map((item, dotIndex) => (
							<View
								key={item.id}
								className={`h-2 rounded-full ${
									dotIndex === index ? "w-5 bg-red" : "w-2 bg-cream/40"
								}`}
							/>
						))}
					</View>
					<Text className="font-body-semibold text-[10px] uppercase tracking-[0.14em] text-red">
						{index + 1} / {GRIC_ARRIVAL_SLIDES.length}
					</Text>
					<Text className="mt-2 font-display text-3xl text-cream">
						{t(slide.titleKey)}
					</Text>
					<Text className="mt-2 font-body text-base leading-6 text-cream/90">
						{t(slide.bodyKey)}
					</Text>
				</View>
			</View>
		</Modal>
	);
};
