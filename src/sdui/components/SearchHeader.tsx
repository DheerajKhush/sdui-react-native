import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import type {SDUIComponentNode} from '../schema/types';
import {safeText, RenderOptions} from './utils';
import {styles} from './sharedStyles';

export const SearchHeader = {
  name: 'SearchHeader',
  description: 'Search input prompt used to start a search flow.',
  props: ['placeholder', 'icon'],
  render: (component: SDUIComponentNode, options?: RenderOptions) => {
    const collapsed = options?.collapsed;
    return (
      <View
        key={component.id}
        style={[styles.searchHeader, collapsed && styles.collapsedSearchHeader]}
      >
        <TouchableOpacity
          style={[styles.searchCard, collapsed && styles.searchCardCollapsed]}
          activeOpacity={0.8}
        >
          {!collapsed ? (
            <View style={styles.searchIconBubble}>
              <Text style={styles.searchIconText}>⌕</Text>
            </View>
          ) : null}
          <Text
            style={[styles.searchText, collapsed && styles.searchTextCollapsed]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {safeText(component.props?.placeholder)}
          </Text>
        </TouchableOpacity>
      </View>
    );
  },
};
