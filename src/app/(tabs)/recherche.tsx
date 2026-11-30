import { useCallback, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { searchDecisions } from '../../api/judilibre';
import { DEFAULT_FILTERS, type Filters } from '../../api/types';
import { DecisionList } from '../../components/DecisionList';
import { FilterBar } from '../../components/FilterBar';
import { useTheme } from '../../lib/theme';
import { usePaged } from '../../lib/usePaged';

export default function SearchScreen() {
  const t = useTheme();
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const load = useCallback(
    (page: number) => searchDecisions(query, filters, page),
    [query, filters],
  );
  const list = usePaged(query ? load : null);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={styles.searchWrap}>
        <TextInput
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() => setQuery(input.trim())}
          placeholder="Mots-clés, article (ex. L. 1235-3), n° de pourvoi"
          placeholderTextColor={t.muted}
          returnKeyType="search"
          autoCorrect={false}
          clearButtonMode="while-editing"
          style={[styles.input, { backgroundColor: t.card, color: t.text, borderColor: t.border }]}
        />
      </View>
      <FilterBar filters={filters} onChange={setFilters} />
      <DecisionList
        data={list.data}
        loading={list.loading}
        error={list.error}
        onEndReached={list.loadMore}
        empty={
          query
            ? 'Aucun résultat pour cette recherche dans la chambre sociale.'
            : 'Saisissez une recherche : elle porte sur les arrêts de la chambre sociale, du plus récent au plus ancien.'
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchWrap: { paddingHorizontal: 16, paddingTop: 12 },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});
