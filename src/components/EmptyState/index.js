import React from 'react';
import Icon from '@expo/vector-icons/FontAwesome5';

import { Container, IconCircle, Title, Message } from './styles';
import { colors } from '../../theme/colors';

export default function EmptyState({ icon = 'music', title, message }) {
  return (
    <Container>
      <IconCircle>
        <Icon name={icon} size={28} color={colors.textMuted} />
      </IconCircle>
      <Title>{title}</Title>
      {message ? <Message>{message}</Message> : null}
    </Container>
  );
}