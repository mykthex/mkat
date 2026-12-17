import globalData from '@csstools/postcss-global-data';
import customMedia from 'postcss-custom-media';
import nesting from 'postcss-nesting';
import pxtorem from 'postcss-pxtorem';

export default {
  plugins: [
    // Must run before postcss-custom-media so --custom-media names resolve
    globalData({
      files: ['./src/styles/mediaQueries.css'],
    }),
    nesting(),
    customMedia(),
    pxtorem({
      rootValue: 16, // The base font size (e.g., 16px for 1rem)
      unitPrecision: 5, // The decimal numbers to allow the REM units to grow to
      propList: ['font-size', '--font*'], // The properties that can change from px to rem (use '*' for all)
      selectorBlackList: [], // Selectors to ignore and leave as px
      replace: true, // Replace px with rem
      mediaQuery: false, // Allow rem to be converted in media queries
      minPixelValue: 0, // Set the minimum pixel value to replace
    }),
  ],
};
