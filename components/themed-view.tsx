import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, pointerEvents, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  // Extract pointerEvents from props to avoid deprecation warning on web
  // Move it to style object instead of passing as a prop
  const viewStyle = [
    { backgroundColor },
    pointerEvents && { pointerEvents },
    style,
  ];

  return <View style={viewStyle} {...otherProps} />;
}
