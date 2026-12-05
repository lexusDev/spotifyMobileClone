import React from 'react';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Container,
  Artwork,
  Info,
  Title,
  Subtitle,
  Controls,
  Control,
} from './styles';

import { usePlayer } from '../../player/PlayerContext';
import { colors } from '../../theme/colors';

export default function MiniPlayer({ onPress }) {
  const { current, playing, toggle, next } = usePlayer();

  if (!current) return null;

  return (
    <Container onPress={onPress}>
      <Artwork source={{ uri: current.artwork }} />
      <Info>
        <Title numberOfLines={1}>{current.title}</Title>
        <Subtitle numberOfLines={1}>{current.artist}</Subtitle>
      </Info>
      <Controls>
        <Control
          onPress={(e) => {
            e.stopPropagation();
            toggle();
          }}
        >
          <Icon
            name={playing ? 'pause' : 'play'}
            size={20}
            color={colors.text}
          />
        </Control>
        <Control
          onPress={(e) => {
            e.stopPropagation();
            next();
          }}
        >
          <Icon name="step-forward" size={20} color={colors.text} />
        </Control>
      </Controls>
    </Container>
  );
}