import { ScrollView, StyleSheet, View } from 'react-native';
import type { Filters } from '../api/types';
import { QUICK_THEMES } from '../lib/format';
import { useTheme } from '../lib/theme';
import { Pill } from './Pill';

type Props = { filters: Filters; onChange: (f: Filters) => void };

export function FilterBar({ filters, onChange }: Props) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Pill
          label="Publiés au Bulletin"
          active={filters.bulletinOnly}
          color={filters.bulletinOnly ? t.bulletin : t.muted}
          bg={filters.bulletinOnly ? t.bulletinSoft : t.card}
          onPress={() => onChange({ ...filters, bulletinOnly: !filters.bulletinOnly })}
        />
        {QUICK_THEMES.map((theme) => {
          const active = filters.theme === theme;
          return (
            <Pill
              key={theme}
              label={theme}
              active={active}
              color={active ? t.accent : t.muted}
              bg={active ? t.accentSoft : t.card}
              onPress={() => onChange({ ...filters, theme: active ? null : theme })}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingVertical: 8 },
  row: { paddingHorizontal: 16, gap: 8 },
});
