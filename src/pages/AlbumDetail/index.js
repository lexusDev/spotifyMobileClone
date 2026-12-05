import React, { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Safe,
  Header,
  Back,
  Art,
  Info,
  Title,
  Subtitle,
  PlayAll,
  PlayAllText,
  List,
  Center,
} from './styles';

import SongRow from '../../components/SongRow';
import EmptyState from '../../components/EmptyState';
import AddToPlaylistModal from '../../components/AddToPlaylistModal';
import { musicApi } from '../../services/api';
import { usePlayer } from '../../player/PlayerContext';
import { colors } from '../../theme/colors';

export default function AlbumDetail({ route, navigation }) {
  const { album } = route.params;
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addTrack, setAddTrack] = useState(null);
  const { playTrack } = usePlayer();

  useEffect(() => {
    (async () => {
      try {
        const list = album.collectionId
          ? await musicApi.lookupAlbum(album.collectionId)
          : [];
        setTracks(list);
      } catch (e) {
        setTracks([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [album]);

  const playAll = () => {
    if (tracks.length === 0) return;
    playTrack(tracks[0], tracks);
    navigation.navigate('NowPlaying');
  };

  return (
    <Safe>
      <Header>
        <Back onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={22} color={colors.text} />
        </Back>
        <Art source={{ uri: album.artwork }} />
        <Info>
          <Title numberOfLines={2}>{album.title}</Title>
          <Subtitle numberOfLines={1}>{album.artist}</Subtitle>
        </Info>
      </Header>

      {loading ? (
        <Center>
          <ActivityIndicator color={colors.highlight} size="large" />
        </Center>
      ) : tracks.length === 0 ? (
        <EmptyState icon="compact-disc" title="Faixas indisponíveis" />
      ) : (
        <>
          <PlayAll onPress={playAll}>
            <Icon name="play" size={16} color={colors.black} />
            <PlayAllText>Tocar</PlayAllText>
          </PlayAll>
          <List
            data={tracks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
            renderItem={({ item }) => (
              <SongRow track={item} onAdd={setAddTrack} />
            )}
          />
        </>
      )}

      <AddToPlaylistModal
        visible={!!addTrack}
        track={addTrack}
        onClose={() => setAddTrack(null)}
      />
    </Safe>
  );
}