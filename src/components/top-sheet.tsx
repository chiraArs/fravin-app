import type { ReactNode } from 'react';
import { Modal, StyleSheet, View } from 'react-native';

import { Colors, Radius, Scrim } from '@/constants/theme';

type Props = {
  visible: boolean;
  children: ReactNode;
  onRequestClose: () => void;
};

/** White panel that drops down from the top over a dimmed screen (design 14). */
export function TopSheet({ visible, children, onRequestClose }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onRequestClose}>
      <View style={styles.scrim}>
        <View style={styles.sheet} accessibilityViewIsModal>
          {children}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: Scrim },
  sheet: {
    minHeight: 256,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 45.5,
    borderBottomLeftRadius: Radius.sheet,
    borderBottomRightRadius: Radius.sheet,
    backgroundColor: Colors.surface,
  },
});
