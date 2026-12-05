import React from 'react';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Container,
  Artwork,
  Info,
  Title,
  Subtitle,
  Actions,
  IconButton,
  PlayingBars,
  Bar,
} from './styles';

import { usePlayer } from '../../player/PlayerContext';
import { useLibrary } from '../../store/LibraryContext';
import { colors } from '../../theme/colors';

function Equalizer() {
  return (
    <PlayingBars>
      <Bar height={8} />
      <Bar height={14} />
      <Bar height={6} />
    </PlayingBars>
  );
}

export default function SongRow({ track, onAdd, onRemove, onPress }) {
  const { playTrack, current, playing } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();

  const isCurrent = current && current.id === track.id;
  const favorite = isFavorite(track.id);

  const handlePress = () => {
    playTrack(track);
    if (onPress) onPress(track);
  };

  return (
    <Container onPress={handlePress}>
      <Artwork source={{ uri: track.artwork }} />
      <Info>
        <Title numberOfLines={1}>{track.title}</Title>
        <Subtitle numberOfLines={1}>
          {track.artist}
          {track.album ? ` • ${track.album}` : ''}
        </Subtitle>
      </Info>

      {isCurrent && playing ? <Equalizer /> : null}

      <Actions>
        <IconButton onPress={() => toggleFavorite(track)}>
          <Icon
            name={favorite ? 'heart' : 'heart'}
            solid={favorite}
            regular={!favorite}
            size={18}
            color={favorite ? colors.highlight : colors.textMuted}
          />
        </IconButton>
        {onAdd ? (
          <IconButton onPress={() => onAdd(track)}>
            <Icon name="plus-circle" size={18} color={colors.textMuted} />
          </IconButton>
        ) : null}
        {onRemove ? (
          <IconButton onPress={() => onRemove(track)}>
            <Icon name="trash" size={16} color={colors.textMuted} />
          </IconButton>
        ) : null}
      </Actions>
    </Container>
  );
}