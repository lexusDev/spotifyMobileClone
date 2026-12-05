import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';

import {
  Safe,
  Header,
  Title,
  Subtitle,
  SectionTitle,
  Row,
  Loading,
  LoadingText,
} from './styles';

import MediaCard from '../../components/MediaCard';
import EmptyState from '../../components/EmptyState';
import { musicApi } from '../../services/api';
import { usePlayer } from '../../player/PlayerContext';
import { colors } from '../../theme/colors';

export default function Home({ navigation }) {
  const [shelves, setShelves] = useState([]);
  const [loading, setLoading] = useState(true);
  const { playTrack } = usePlayer();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await musicApi.featured();
      setShelves(data);
    } catch (e) {
      setShelves([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openTrack = (track, list) => {
    playTrack(track, list);
    navigation.navigate('NowPlaying');
  };

  if (loading) {
    return (
      <Safe>
        <Loading>
          <ActivityIndicator color={colors.highlight} size="large" />
          <LoadingText>Buscando destaques...</LoadingText>
        </Loading>
      </Safe>
    );
  }

  return (
    <Safe>
      <Header>
        <Title>Catálogo</Title>
        <Subtitle>Descubra e ouça seus favoritos</Subtitle>
      </Header>

      {shelves.length === 0 ? (
        <EmptyState
          icon="search"
          title="Nenhum destaque"
          message="Não foi possível carregar o catálogo. Tente novamente."
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {shelves.map((shelf) => (
            <React.Fragment key={shelf.title}>
              <SectionTitle>{shelf.title}</SectionTitle>
              <Row>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                >
                  {shelf.tracks.map((track) => (
                    <MediaCard
                      key={track.id}
                      item={track}
                      onPress={() => openTrack(track, shelf.tracks)}
                    />
                  ))}
                </ScrollView>
              </Row>
            </React.Fragment>
          ))}
        </ScrollView>
      )}
    </Safe>
  );
}