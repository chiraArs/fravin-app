import type { ReactNode } from 'react';
import { Modal, StyleSheet, View } from 'react-native';

import { Colors, Radius, Scrim } from '@/constants/theme';

type Props = {
  visible: boolean;
  children: ReactNode;
  /** Called by the Android back button. Leave out to make the sheet impossible to close that way. */
  onRequestClose?: () => void;
};

/** Full-width white card with round corners in the middle of a dimmed screen (designs 04, 05). */
export function CenterSheet({ visible, children, onRequestClose }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onRequestClose ?? (() => {})}>
      <View style={styles.scrim}>
        <View style={styles.sheet} accessibilityViewIsModal>
          {children}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, justifyContent: 'center', backgroundColor: Scrim },
  sheet: {
    minHeight: 302,
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 31,
    borderRadius: Radius.sheet,
    backgroundColor: Colors.surface,
  },
});
