import Image from "next/image";
import colors from "@/design-system/tokens/colors.json";
import spacing from "@/design-system/tokens/spacing.json";
import typography from "@/design-system/tokens/typography.json";

export default function Home() {
  return (
    <main
      className="grid min-h-svh content-center justify-items-center text-center"
      style={{
        backgroundColor: colors.background,
        color: colors.onBackground,
        padding: spacing.padding.mobile,
        gap: spacing.scale[2],
        fontFamily: `"${typography.fontFamilies.english}", sans-serif`,
        fontSize: typography.styles.body.fontSize.desktop,
        lineHeight: typography.lineHeights.english,
      }}
    >
      <h1>
        <Image src="/branding/logo.png" alt="JanSaathi / જનસાથી" width={240} height={80} preload />
      </h1>
      <p>By your side, when you need help.</p>
      <p lang="gu" style={{ fontFamily: `"${typography.fontFamilies.gujarati}", sans-serif`, lineHeight: typography.lineHeights.gujarati }}>
        જરૂરિયાતની દરેક ક્ષણે, તમારી સાથે.
      </p>
      <p lang="hi" style={{ fontFamily: `"${typography.fontFamilies.hindi}", sans-serif`, lineHeight: typography.lineHeights.hindi }}>
        ज़रूरत की हर घड़ी में, आपके साथ।
      </p>
    </main>
  );
}
