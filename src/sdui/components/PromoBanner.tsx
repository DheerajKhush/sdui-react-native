import React from 'react';
import {ImageBackground, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {styles} from './sharedStyles';

export const PromoBanner = {
  name: 'PromoBanner',
  description: 'Large promotional hero banner with action button.',
  props: ['image', 'cta'],
  render: (component: SDUIComponentNode) => {
    const imageSource = component.props?.image ? IMAGE_MAP[component.props.image as string] : undefined;
    return (
      <TouchableOpacity key={component.id} style={styles.section} onPress={() => {}}>
        <ImageBackground
          source={imageSource ?? IMAGE_MAP.all}
          style={styles.promoBanner}
          imageStyle={styles.promoBannerImage}
        />
        
      </TouchableOpacity>
    );
  },
};
