import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { tokens } from '../theme/tokens';
import { brandType } from '../theme/type';

type ButtonProps = {
  label: string;
  onPress: () => void;
  primary?: boolean;
  selected?: boolean;
};

export function Button({ label, onPress, primary, selected }: ButtonProps) {
  const filled = primary || selected;
  return (
    <Pressable
      accessibilityRole="button"
      {...(selected === undefined
        ? {}
        : Platform.OS === 'web'
          ? { 'aria-pressed': selected }
          : { accessibilityState: { selected } })}
      onPress={onPress}
      style={({ pressed }) => [styles.button, filled && styles.filled, pressed && styles.pressed]}
    >
      <Text style={[styles.label, filled && styles.inverse]}>{label}</Text>
    </Pressable>
  );
}

const { color, space, radius, touchTarget } = tokens;
export const styles = StyleSheet.create({
  field: {
    color: color.text,
    borderColor: color.accent,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.md,
    fontSize: 17,
  },
  launcher: { alignItems: 'center', paddingHorizontal: space.md, paddingBottom: space.xl },
  page: { flexGrow: 1, backgroundColor: color.canvas, padding: space.md, alignItems: 'center' },
  sheet: { width: '100%', maxWidth: 580, gap: space.md, paddingVertical: space.md },
  top: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' },
  brand: { fontFamily: brandType.heading, color: color.warm, fontSize: 23, fontWeight: '700' },
  title: { fontFamily: brandType.heading, fontWeight: '700', color: color.text, fontSize: 27 },
  heading: { fontFamily: brandType.heading, fontWeight: '600', fontSize: 18, color: color.text },
  body: { fontFamily: brandType.body, fontSize: 17, lineHeight: 25, color: color.mutedText },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  button: {
    borderWidth: 1,
    borderColor: color.accent,
    borderRadius: radius.pill,
    maxWidth: '100%',
    justifyContent: 'center',
    minHeight: touchTarget.minimum,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    backgroundColor: color.surface,
  },
  label: {
    fontFamily: brandType.body,
    fontWeight: '600',
    color: color.text,
    textAlign: 'center',
    fontSize: 16,
  },
  filled: { backgroundColor: color.accent },
  inverse: { color: color.accentText },
  pressed: { opacity: 0.8 },
  sample: {
    borderLeftColor: color.warm,
    borderLeftWidth: 3,
    padding: space.md,
    gap: space.sm,
    backgroundColor: color.surface,
  },
  ipa: { color: color.text, fontSize: 21 },
  sampleText: { fontSize: 23, fontWeight: '600', paddingVertical: space.md, color: color.text },
});
