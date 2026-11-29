import type { ImageSourcePropType } from "react-native";

export type GricArrivalSlide = {
	id: string;
	source: ImageSourcePropType;
	titleKey: string;
	bodyKey: string;
};

export const GRIC_ARRIVAL_SLIDES: GricArrivalSlide[] = [
	{
		id: "skyline",
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		source: require("../../assets/gric-arrival/01-city-skyline.jpg"),
		titleKey: "quiz.arrival.slides.skyline.title",
		bodyKey: "quiz.arrival.slides.skyline.body",
	},
	{
		id: "rooftops",
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		source: require("../../assets/gric-arrival/02-rooftops.jpg"),
		titleKey: "quiz.arrival.slides.rooftops.title",
		bodyKey: "quiz.arrival.slides.rooftops.body",
	},
	{
		id: "fountain",
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		source: require("../../assets/gric-arrival/03-fountain-view.jpg"),
		titleKey: "quiz.arrival.slides.fountain.title",
		bodyKey: "quiz.arrival.slides.fountain.body",
	},
	{
		id: "stMark",
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		source: require("../../assets/gric-arrival/04-st-mark.jpg"),
		titleKey: "quiz.arrival.slides.stMark.title",
		bodyKey: "quiz.arrival.slides.stMark.body",
	},
	{
		id: "funicular",
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		source: require("../../assets/gric-arrival/05-funicular.jpg"),
		titleKey: "quiz.arrival.slides.funicular.title",
		bodyKey: "quiz.arrival.slides.funicular.body",
	},
];
