import { Text, type TextProps } from '@react-three/drei';
import { FONT_URLS, type FontVariant } from '../../../assets/fonts/fonts';

export interface SpatialTextProps extends Omit<TextProps, 'font'> {
  variant?: FontVariant;
}

/**
 * SpatialText enforces local bundled WOFF 1.0 fonts so troika-three-text
 * never queries external font CDNs at runtime.
 */
export function SpatialText({
  variant = 'regular',
  color = '#e2e8f0',
  anchorX = 'center',
  anchorY = 'middle',
  ...props
}: SpatialTextProps) {
  return (
    <Text
      font={FONT_URLS[variant]}
      color={color}
      anchorX={anchorX}
      anchorY={anchorY}
      {...props}
    />
  );
}
