import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { reportClientError } from '@/shared/observability/errorTracker';

interface AppErrorBoundaryState {
  hasError: boolean;
}

/** Keeps a render failure inside the navigation tree from taking down the app. */
export class AppErrorBoundary extends React.Component<React.PropsWithChildren, AppErrorBoundaryState> {
  public state: AppErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error): void {
    reportClientError(error, { area: 'render-boundary' });
  }

  private recover = (): void => this.setState({ hasError: false });

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <View accessibilityRole="alert" style={styles.container}>
          <Text style={styles.title}>We could not display this screen.</Text>
          <Text style={styles.message}>Try again. If the problem continues, contact support.</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Try again" onPress={this.recover} style={styles.button}>
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  message: { marginTop: 8, textAlign: 'center' },
  button: { marginTop: 20, paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#3B82F6', borderRadius: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: '600' },
});
