import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  margin: 0 ${spacing.sm}px ${spacing.sm}px;
  padding: ${spacing.sm}px;
  border-radius: 6px;
  background-color: ${colors.surfaceLight};
`;

export const Artwork = styled.Image`
  width: 44px;
  height: 44px;
  border-radius: 4px;
`;

export const Info = styled.View`
  flex: 1;
  margin-left: ${spacing.md}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 14px;
  font-weight: 600;
`;

export const Subtitle = styled.Text`
  color: ${colors.textMuted};
  font-size: 12px;
`;

export const Controls = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const Control = styled.TouchableOpacity`
  padding: ${spacing.sm}px;
`;