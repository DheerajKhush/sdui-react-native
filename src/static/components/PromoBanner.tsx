import React from 'react';
import { View, ImageBackground } from 'react-native';
import IMAGE_MAP from './images';
import { styles } from './sharedStyles';

export const StaticPromoBanner = ({ image }: { image: string }) => (
  <View style={styles.section}>
    <ImageBackground
      source={IMAGE_MAP[image] ?? IMAGE_MAP.all}
      style={styles.promoBanner}
      imageStyle={styles.promoBannerImage}
    />
  </View>
);

export default StaticPromoBanner;
