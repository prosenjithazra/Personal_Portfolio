import { PaletteMode } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import type { ThemeOptions } from "@mui/material/styles";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import { palette } from "./_palette";

export const sora = Sora({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

export const inter = Inter({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const MuiThemeOptions = (mode: PaletteMode): ThemeOptions => {
  return {
    palette: palette(mode),
    typography: {
      fontFamily: [`${inter.style.fontFamily}`].join(","),
      fontSize: 14,
      h1: {
        fontSize: "64px",
        lineHeight: "1.2",
        fontWeight: "700",
        letterSpacing: '-1.5px',
        fontFamily: [`${sora.style.fontFamily}`].join(","),
        "@media(max-width:1199px)": {
          fontSize: "48px",
        },
        "@media(max-width:899px)": {
          fontSize: "38px",
        },
        "@media(max-width:599px)": {
          fontSize: "32px",
          lineHeight: "1",
        },
      },
      h2: {
        fontSize: "44px",
        lineHeight: "1.2",
        fontWeight: "700",
        color: palette(mode).text.primary,
        fontFamily: [`${sora.style.fontFamily}`].join(","),
        "@media(max-width:1199px)": {
          fontSize: "36px",
        },
        "@media(max-width:899px)": {
          fontSize: "30px",
        },
        "@media(max-width:599px)": {
          fontSize: "24px",
          lineHeight: "1",
        },
      },
      h3: {
        fontSize: "20px",
        lineHeight: "1.3",
        fontWeight: "600",
        color: palette(mode).text.primary,
        fontFamily: [`${sora.style.fontFamily}`].join(","),
      },
      h4: {
        fontSize: "16px",
        lineHeight: "1.4",
        fontWeight: "600",
        color: palette(mode).text.primary,
        fontFamily: [`${sora.style.fontFamily}`].join(","),
      },
      h5: {
        fontSize: "24px",
        lineHeight: "1.2",
        fontWeight: "600",
        fontFamily: [`${sora.style.fontFamily}`].join(","),
      },
      h6: {
        fontSize: "12px",
        lineHeight: "1.2",
        fontWeight: "600",
        fontFamily: [`${jetbrainsMono.style.fontFamily}`].join(","),
      },
      body1: {
        fontSize: "16px",
        lineHeight: "1.6",
        fontWeight: 400,
        fontFamily: [`${inter.style.fontFamily}`].join(","),
      },
      body2: {
        fontSize: "14px",
        lineHeight: "1.5",
        color: palette(mode).text.secondary,
        fontWeight: 400,
        fontFamily: [`${inter.style.fontFamily}`].join(","),
      },
      caption: {
        fontSize: "12px",
        lineHeight: "1.5",
        fontFamily: [`${jetbrainsMono.style.fontFamily}`].join(","),
      },
    },
    shadows: [
      "none",
      "0px 2px 4px 0px rgba(0, 0, 0, 0.2)",
      "0px 2px 6px 0px rgba(0, 0, 0, 0.25)",
      "0px 3px 8px 0px rgba(0, 0, 0, 0.25)",
      "0px 3px 9px 0px rgba(0, 0, 0, 0.3)",
      "0px 4px 10px 0px rgba(0, 0, 0, 0.3)",
      "0px 4px 11px 0px rgba(0, 0, 0, 0.32)",
      "0px 4px 18px 0px rgba(0, 0, 0, 0.2)",
      "0px 4px 13px 0px rgba(0, 0, 0, 0.35)",
      "0px 5px 14px 0px rgba(0, 0, 0, 0.35)",
      "0px 5px 15px 0px rgba(0, 0, 0, 0.4)",
      "0px 5px 16px 0px rgba(0, 0, 0, 0.4)",
      "0px 6px 17px 0px rgba(0, 0, 0, 0.45)",
      "0px 6px 18px 0px rgba(0, 0, 0, 0.45)",
      "0px 6px 19px 0px rgba(0, 0, 0, 0.5)",
      "0px 7px 20px 0px rgba(0, 0, 0, 0.5)",
      "0px 7px 21px 0px rgba(0, 0, 0, 0.55)",
      "0px 7px 22px 0px rgba(0, 0, 0, 0.55)",
      "0px 8px 23px 0px rgba(0, 0, 0, 0.6)",
      "0px 8px 24px 6px rgba(0, 0, 0, 0.6)",
      "0px 9px 25px 0px rgba(0, 0, 0, 0.65)",
      "0px 9px 26px 0px rgba(0, 0, 0, 0.65)",
      "0px 9px 27px 0px rgba(0, 0, 0, 0.7)",
      "0px 10px 28px 0px rgba(0, 0, 0, 0.7)",
      "0px 10px 30px 0px rgba(0, 0, 0, 0.75)",
    ],
    components: {
      MuiSkeleton: {
        defaultProps: {
          animation: "wave",
        },
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => {
            return {
              borderRadius: "16px",
              boxShadow: `0px 8px 24px 0px rgba(0, 0, 0, 0.35)`,
              border: "1px solid rgba(255, 255, 255, 0.05)",
            };
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: () => {
            return {
              "@media(max-width:899px)": {
                minHeight: "20px",
              },
            };
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: () => {
            return {
              overflow: "visible !important",
              filter: "drop-shadow(0px 2px 8px rgba(0, 0, 0, 0.5))",
              background: "#0F172A",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              marginTop: "6px",
              "@media(max-width:899px)": {
                marginTop: "0",
              },
            };
          },
          list: () => {
            return {
              paddingTop: "4px",
              paddingBottom: "4px",
            };
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: ({ ownerState, theme }) => {
            if (
              ownerState.variant === "contained" &&
              ownerState.color === "primary"
            ) {
              return {
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                borderRadius: "12px",
                fontWeight: 600,
                fontSize: "14px",
                padding: "14px 28px",
                lineHeight: 1.15,
                textTransform: "none",
                fontFamily: inter.style.fontFamily,
                color: theme.palette.common.white,
                boxShadow: `0 4px 15px ${theme.palette.primary.main}4D`,
                "@media(max-width: 1199px)": {
                  padding: "12px 20px",
                },
                "&:hover": {
                  background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
                  boxShadow: `0 6px 20px ${theme.palette.primary.main}80`,
                },
              };
            }
            if (
              ownerState.variant === "contained" &&
              ownerState.color === "info"
            ) {
              return {
                background: theme.palette.common.white,
                borderRadius: "12px",
                fontWeight: 600,
                fontSize: "14px",
                color: "#0F172A",
                padding: "14px 28px",
                lineHeight: 1.1,
                textTransform: "none",
                fontFamily: inter.style.fontFamily,
                "&:hover": {
                  background: theme.palette.grey[200],
                },
              };
            }
          },
        },
        defaultProps: {
          disableElevation: true,
        },
      },
      MuiBackdrop: {
        styleOverrides: {
          root: {
            backdropFilter: "blur(4px)",
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: ({ theme }) => ({
            backgroundColor: theme?.palette?.secondary.main,
          }),
        },
      },
    },
  };
};

export const muiTheme = createTheme(MuiThemeOptions("dark"));
