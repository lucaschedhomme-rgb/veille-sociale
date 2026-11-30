import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { View } from 'react-native';
import type { Decision } from '../../api/types';
import { DecisionList } from '../../components/DecisionList';
import { getFavorites } from '../../lib/storage';
import { useTheme } from '../../lib/theme';

export default function FavoritesScreen() {
  const t = useTheme();
  const [data, setData] = useState<Decision[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      getFavorites().then((f) => {
        setData(f);
        setLoading(false);
      });
    }, []),
  );

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, paddingTop: 12 }}>
      <DecisionList
        data={data}
        loading={loading}
        empty="Aucun favori. Ouvrez un arrêt et touchez l'étoile pour le conserver ici."
      />
    </View>
  );
}
