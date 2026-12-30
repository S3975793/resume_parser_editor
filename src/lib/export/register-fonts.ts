import { Font } from "@react-pdf/renderer";

export function registerPDFFonts(
    fontDirectory = "/fonts"
): void {
    Font.register({
        family: "Noto Sans",
        fonts: [
            {
                src: `${fontDirectory}/NotoSans-Regular.ttf`,
                fontWeight: 400,
            },
            {
                src: `${fontDirectory}/NotoSans-Bold.ttf`,
                fontWeight: 700,
            },
        ],
    });

    Font.registerHyphenationCallback(
        (word) => [word]
    );
}
