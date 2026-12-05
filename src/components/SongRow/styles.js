import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: ${spacing.sm}px 0;
`;

export const Artwork = styled.Image`
  width: 48px;
  height: 48px;
  border-radius: 4px;
  background-color: ${colors.surfaceLight};
`;

export const Info = styled.View`
  flex: 1;
  margin-left: ${spacing.md}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 15px;
  font-weight: 600;
`;

export const Subtitle = styled.Text`
  color: ${colors.textMuted};
  font-size: 12px;
  margin-top: 2px;
`;

export const Actions = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const IconButton = styled.TouchableOpacity`
  padding: ${spacing.sm}px;
`;

export const PlayingBars = styled.View`
  flex-direction: row;
  align-items: flex-end;
  height: 16px;
  margin-right: ${spacing.sm}px;
`;

export const Bar = styled.View`
  width: 3px;
  height: ${(p) => p.height}px;
  margin: 0 1px;
  background-color: ${colors.highlight};
  border-radius: 1px;
`;