import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { label: string; color: string; bg: string; onPress?: () => void; active?: boolean };

export function Pill({ label, color, bg, onPress, active }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityState={onPress ? { selected: !!active } : undefined}
      style={[styles.pill, { backgroundColor: bg, borderColor: active ? color : 'transparent' }]}
    >
      <Text style={[styles.text, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999, borderWidth: 1 },
  text: { fontSize: 12, fontWeight: '600' },
});
