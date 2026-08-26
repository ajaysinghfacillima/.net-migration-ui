import React from 'react';
import { View } from 'react-native';

export interface AccessibleLiveRegionProps {
  children: React.ReactNode;
  announcement?: string;
  testID?: string;
}

export const AccessibleLiveRegion: React.FC<AccessibleLiveRegionProps> = ({
  children,
  announcement,
  testID,
}) => {
  return (
    <View
      testID={testID}
      accessibilityLiveRegion="polite"
      accessibilityLabel={announcement}
    >
      {children}
    </View>
  );
};
