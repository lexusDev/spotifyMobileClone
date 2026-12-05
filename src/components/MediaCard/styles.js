import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Container = styled.TouchableOpacity`
  width: 150px;
  margin-right: ${spacing.md}px;
`;

export const Artwork = styled.Image`
  width: 150px;
  height: 150px;
  border-radius: 6px;
  background-color: ${colors.surfaceLight};
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 14px;
  font-weight: 600;
  margin-top: ${spacing.sm}px;
`;

export const Subtitle = styled.Text`
  color: ${colors.textMuted};
  font-size: 12px;
  margin-top: 2px;
`;