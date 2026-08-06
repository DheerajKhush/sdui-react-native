import React from 'react';
import {View, Text, ImageBackground, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import IMAGE_MAP from './images';
import {styles} from './sharedStyles';
import {useSDUIActionContext} from '../actions';

export const ClickableCard = {
  name: 'ClickableCard',
  description: 'Simple reusable clickable card or banner that dispatches actions with source info.',
  props: ['title', 'subtitle', 'image'],
  render: (component: SDUIComponentNode) => {
    const {dispatchActions, dispatchAction} = useSDUIActionContext();

    const handlePress = async () => {
      const actions = Array.isArray(component.actions) ? component.actions : [];
      if (actions.length === 0) {
        return;
      }

      const augmented = actions.map(a => ({
        ...a,
        params: {
          ...(a.params ?? {}),
          _fromComponentId: component.id,
          _fromComponentType: component.type,
        },
      }));

      // If single action, allow direct dispatchAction for simple returns
      if (augmented.length === 1) {
        // @ts-ignore
        await dispatchAction(augmented[0]);
        return;
      }

      await dispatchActions(augmented);
    };

    const title = component.props?.title ?? '';
    const subtitle = component.props?.subtitle ?? '';
    const imageSource = component.props?.image ? IMAGE_MAP[component.props.image as string] : undefined;

    // Choose banner or card layout based on presence of title
    if (!title) {
      return (
        <TouchableOpacity key={component.id} onPress={handlePress} style={styles.section}>
          <ImageBackground
            source={imageSource ?? IMAGE_MAP.all}
            style={styles.promoBanner}
            imageStyle={styles.promoBannerImage}
          />
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity key={component.id} onPress={handlePress} style={{marginBottom: 12}}>
        <ImageBackground
          source={imageSource ?? IMAGE_MAP.all}
          style={styles.featuredCard}
          imageStyle={{resizeMode: 'cover'}}
        >
          <View>
            <Text style={styles.featuredCardTitle}>{String(title)}</Text>
            {subtitle ? <Text style={{color: '#fff', opacity: 0.9}}>{String(subtitle)}</Text> : null}
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  },
};

export default ClickableCard;
