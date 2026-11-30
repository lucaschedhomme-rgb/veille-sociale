import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import type { Decision } from '../api/types';
import { useTheme } from '../lib/theme';
import { DecisionCard } from './DecisionCard';

type Props = {
  data: Decision[];
  loading: boolean;
  refreshing?: boolean;
  error?: string | null;
  empty: string;
  onRefresh?: () => void;
  onEndReached?: () => void;
  header?: React.ReactElement;
};

export function DecisionList(p: Props) {
  const t = useTheme();
  return (
    <FlatList
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={styles.content}
      data={p.data}
      keyExtractor={(d) => d.id}
      renderItem={({ item }) => <DecisionCard decision={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      ListHeaderComponent={p.header}
      onEndReached={p.onEndReached}
      onEndReachedThreshold={0.4}
      refreshControl={
        p.onRefresh ? (
          <RefreshControl refreshing={!!p.refreshing} onRefresh={p.onRefresh} tintColor={t.accent} />
        ) : undefined
      }
      ListEmptyComponent={
        p.loading ? undefined : (
          <Text style={[styles.empty, { color: p.error ? t.accent : t.muted }]}>{p.error ?? p.empty}</Text>
        )
      }
      ListFooterComponent={p.loading ? <ActivityIndicator style={{ margin: 24 }} color={t.accent} /> : undefined}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 32 },
  empty: { textAlign: 'center', marginTop: 48, fontSize: 15, paddingHorizontal: 24, lineHeight: 22 },
});
