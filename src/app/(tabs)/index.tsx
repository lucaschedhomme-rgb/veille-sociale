import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { fetchLatest } from '../../api/judilibre';
import { DEFAULT_FILTERS, type Filters } from '../../api/types';
import { DecisionList } from '../../components/DecisionList';
import { DemoBanner } from '../../components/DemoBanner';
import { FilterBar } from '../../components/FilterBar';
import { DEMO_MODE, FEED_DAYS } from '../../config';
import { useTheme } from '../../lib/theme';
import { usePaged } from '../../lib/usePaged';

export default function FeedScreen() {
  const t = useTheme();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const load = useCallback((page: number) => fetchLatest(filters, page), [filters]);
  const list = usePaged(load);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <DemoBanner />
      <FilterBar filters={filters} onChange={setFilters} />
      <DecisionList
        data={list.data}
        loading={list.loading}
        refreshing={list.refreshing}
        error={list.error}
        onRefresh={list.refresh}
        onEndReached={list.loadMore}
        empty={`Aucun arrêt de la chambre sociale sur les ${FEED_DAYS} derniers jours avec ces filtres.`}
        header={
          list.total > 0 && !DEMO_MODE ? (
            <Text style={[styles.count, { color: t.muted }]}>
              Chambre sociale, {FEED_DAYS} derniers jours : {list.total} arrêt{list.total > 1 ? 's' : ''}
              {filters.theme ? ` (filtre thème appliqué sur les arrêts chargés)` : ''}
            </Text>
          ) : undefined
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  count: { fontSize: 13, marginBottom: 10 },
});
