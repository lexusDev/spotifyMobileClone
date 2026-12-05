import React, { useState } from 'react';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Safe,
  Header,
  Title,
  Subtitle,
  PlayAll,
  PlayAllText,
  List,
} from './styles';

import SongRow from '../../components/SongRow';
import EmptyState from '../../components/EmptyState';
import AddToPlaylistModal from '../../components/AddToPlaylistModal';
import { useLibrary } from '../../store/LibraryContext';
import { usePlayer } from '../../player/PlayerContext';
import { colors } from '../../theme/colors';

export default function Favorites({ navigation }) {
  const { favorites } = useLibrary();
  const { playTrack } = usePlayer();
  const [addTrack, setAddTrack] = useState(null);

  const playAll = () => {
    if (favorites.length === 0) return;
    playTrack(favorites[0], favorites);
    navigation.navigate('NowPlaying');
  };

  return (
    <Safe>
      <Header>
        <Title>Favoritos</Title>
        <Subtitle>
          {favorites.length} música{favorites.length !== 1 ? 's' : ''}
        </Subtitle>
        {favorites.length > 0 ? (
          <PlayAll onPress={playAll}>
            <Icon name="play" size={16} color={colors.black} />
            <PlayAllText>Tocar tudo</PlayAllText>
          </PlayAll>
        ) : null}
      </Header>

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Sem favoritos"
          message="Toque no coração de uma música para salvá-la aqui."
        />
      ) : (
        <List
          data={favorites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
          renderItem={({ item }) => (
            <SongRow track={item} onAdd={setAddTrack} />
          )}
        />
      )}

      <AddToPlaylistModal
        visible={!!addTrack}
        track={addTrack}
        onClose={() => setAddTrack(null)}
      />
    </Safe>
  );
}