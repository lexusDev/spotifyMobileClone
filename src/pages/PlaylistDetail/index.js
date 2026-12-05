import React from 'react';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Safe,
  Header,
  Back,
  Title,
  Subtitle,
  PlayAll,
  PlayAllText,
  List,
} from './styles';

import SongRow from '../../components/SongRow';
import EmptyState from '../../components/EmptyState';
import { useLibrary } from '../../store/LibraryContext';
import { usePlayer } from '../../player/PlayerContext';
import { colors } from '../../theme/colors';

export default function PlaylistDetail({ route, navigation }) {
  const { playlistId } = route.params;
  const { playlists, removeFromPlaylist } = useLibrary();
  const { playTrack } = usePlayer();

  const playlist = playlists.find((p) => p.id === playlistId);

  if (!playlist) {
    return (
      <Safe>
        <Header>
          <Back onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={22} color={colors.text} />
          </Back>
        </Header>
        <EmptyState icon="list" title="Playlist não encontrada" />
      </Safe>
    );
  }

  const playAll = () => {
    if (playlist.tracks.length === 0) return;
    playTrack(playlist.tracks[0], playlist.tracks);
    navigation.navigate('NowPlaying');
  };

  return (
    <Safe>
      <Header>
        <Back onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={22} color={colors.text} />
        </Back>
        <Title numberOfLines={1}>{playlist.name}</Title>
        <Subtitle>
          {playlist.tracks.length} música
          {playlist.tracks.length !== 1 ? 's' : ''}
        </Subtitle>
        {playlist.tracks.length > 0 ? (
          <PlayAll onPress={playAll}>
            <Icon name="play" size={16} color={colors.black} />
            <PlayAllText>Tocar tudo</PlayAllText>
          </PlayAll>
        ) : null}
      </Header>

      {playlist.tracks.length === 0 ? (
        <EmptyState
          icon="music"
          title="Playlist vazia"
          message="Adicione músicas usando o botão + em qualquer faixa."
        />
      ) : (
        <List
          data={playlist.tracks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
          renderItem={({ item }) => (
            <SongRow
              track={item}
              onRemove={() => removeFromPlaylist(playlist.id, item.id)}
            />
          )}
        />
      )}
    </Safe>
  );
}