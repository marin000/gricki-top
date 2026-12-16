import * as Haptics from "expo-haptics";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Modal, Pressable, Text, View } from "react-native";

import { Button, QuizFinaleScene } from "@/components";

type QuizFinaleModalProps = {
	visible: boolean;
	score: number;
	onClose: () => void;
};

export const QuizFinaleModal = ({
	visible,
	score,
	onClose,
}: QuizFinaleModalProps) => {
	const { t } = useTranslation();
	const isPerfect = score >= 5;
	const variant = isPerfect ? "perfect" : "continue";

	useEffect(() => {
		if (!visible) {
			return;
		}
		if (isPerfect) {
			void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
			return;
		}
		void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
	}, [isPerfect, visible]);

	return (
		<Modal
			visible={visible}
			animationType="fade"
			presentationStyle="fullScreen"
			onRequestClose={onClose}
		>
			<View className="flex-1 bg-cream px-5 pb-10 pt-14">
				<View className="flex-row items-center justify-between">
					<View className="mr-3 flex-1">
						<Text className="font-body-semibold text-[10px] uppercase tracking-[0.17em] text-red">
							{t(
								isPerfect
									? "quiz.finale.perfectEyebrow"
									: "quiz.finale.continueEyebrow",
							)}
						</Text>
						<Text className="mt-1 font-display text-3xl text-ink-primary">
							{t(
								isPerfect
									? "quiz.finale.perfectTitle"
									: "quiz.finale.continueTitle",
							)}
						</Text>
					</View>
					<Pressable
						accessibilityRole="button"
						onPress={onClose}
						className="h-10 w-10 items-center justify-center rounded-full border border-line"
					>
						<Text className="font-display text-2xl text-ink-primary">×</Text>
					</Pressable>
				</View>

				<View className="mt-4 min-h-0 flex-1">
					{visible ? <QuizFinaleScene key={variant} variant={variant} /> : null}
				</View>

				<Text className="mt-2 text-center font-body text-base leading-6 text-ink-muted">
					{t(
						isPerfect ? "quiz.finale.perfectBody" : "quiz.finale.continueBody",
					)}
				</Text>

				<View className="mt-6">
					<Button label={t("quiz.finale.close")} onPress={onClose} />
				</View>
			</View>
		</Modal>
	);
};
