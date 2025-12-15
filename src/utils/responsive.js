import { widthPercentageToDP as wp,
    heightPercentageToDP as hp,
    listenOrientationChange as loc,
    removeOrientationListener as rol
} from "react-native-responsive-screen";

//breakpoints
export const isSmallPhone = wp('100%') < 375;
export const isMediumPhone = wp('100%') >= 375 && wp('100%') < 414;
export const isLargePhone = wp('100%') >= 414 && wp('100%') < 768;
export const isTablet = wp('100%') >= 768 && wp('100%') < 1024;
export const isDesktop = wp('100%') >= 1024;

export const getFontSize = (size) => {
  if (isSmallPhone) return hp(size * 0.7);
  if (isTablet) return hp(size * 1.2);
  return hp(size);
};

export {wp, hp, loc, rol};