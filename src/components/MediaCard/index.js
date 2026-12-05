import React from 'react';

import { Container, Artwork, Title, Subtitle } from './styles';

export default function MediaCard({ item, onPress }) {
  return (
    <Container onPress={() => onPress && onPress(item)}>
      <Artwork source={{ uri: item.artwork }} />
      <Title numberOfLines={1}>{item.title}</Title>
      <Subtitle numberOfLines={1}>{item.artist}</Subtitle>
    </Container>
  );
}