import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { AppSelect } from '@/shared/ui/Select';

export interface SourceProviderSelectorProps {
  selectedProvider: string;
  onProviderChange: (provider: string) => void;
  providers: Array<{ label: string; value: string }>;
  testID?: string;
}

export const SourceProviderSelector: React.FC<SourceProviderSelectorProps> = ({
  selectedProvider,
  onProviderChange,
  providers,
  testID,
}) => {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      style={[styles.container, { marginBottom: theme.spacing[4] }]}
    >
      <AppSelect
        label="Source Provider"
        value={selectedProvider}
        onValueChange={onProviderChange}
        options={providers}
        placeholder="Select a source provider"
        testID={testID ? `${testID}-select` : undefined}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
});
