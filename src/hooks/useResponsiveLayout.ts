import { useWindowDimensions } from "react-native";

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;
  const isSmallDevice = width < 380;
  const isTablet = width >= 768;

  return {
    width,
    height,
    isLandscape,
    isSmallDevice,
    isTablet,

    screenPadding: isSmallDevice ? "px-4" : "px-6",

    contentWidth:
      isTablet || isLandscape
        ? "w-full max-w-3xl self-center"
        : "w-full",

    authCardWidth:
      isTablet || isLandscape
        ? "w-full max-w-xl self-center"
        : "w-full",

    listColumns: isTablet || isLandscape ? 2 : 1,

    titleSize: isSmallDevice ? "text-4xl" : "text-5xl",
  };
}