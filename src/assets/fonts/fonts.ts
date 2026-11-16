import spaceGroteskRegularUrl from '@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff?url';
import spaceGroteskSemiBoldUrl from '@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff?url';
import spaceGroteskBoldUrl from '@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff?url';
import jetbrainsMonoRegularUrl from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff?url';
import jetbrainsMonoBoldUrl from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff?url';
import helvetikerBoldUrl from './helvetiker_bold.typeface.json?url';

export type FontVariant = 'regular' | 'semibold' | 'bold' | 'mono' | 'monoBold';

export const FONT_URLS: Record<FontVariant, string> = {
  regular: spaceGroteskRegularUrl,
  semibold: spaceGroteskSemiBoldUrl,
  bold: spaceGroteskBoldUrl,
  mono: jetbrainsMonoRegularUrl,
  monoBold: jetbrainsMonoBoldUrl,
};

export {
  spaceGroteskRegularUrl,
  spaceGroteskSemiBoldUrl,
  spaceGroteskBoldUrl,
  jetbrainsMonoRegularUrl,
  jetbrainsMonoBoldUrl,
  helvetikerBoldUrl,
};
