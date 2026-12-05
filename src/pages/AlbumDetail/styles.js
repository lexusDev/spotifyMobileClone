import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Safe = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.background};
`;

export const Header = styled.View`
  padding: ${spacing.lg}px;
  flex-direction: row;
  align-items: center;
`;

export const Back = styled.TouchableOpacity`
  margin-right: ${spacing.md}px;
`;

export const Art = styled.Image`
  width: 96px;
  height: 96px;
  border-radius: 8px;
  background-color: ${colors.surfaceLight};
`;

export const Info = styled.View`
  flex: 1;
  margin-left: ${spacing.md}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 20px;
  font-weight: 800;
`;

export const Subtitle = styled.Text`
  color: ${colors.textMuted};
  font-size: 13px;
  margin-top: ${spacing.xs}px;
`;

export const PlayAll = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  background-color: ${colors.highlight};
  padding: ${spacing.sm}px ${spacing.lg}px;
  border-radius: 24px;
  margin: ${spacing.md}px ${spacing.lg}px;
`;

export const PlayAllText = styled.Text`
  color: ${colors.black};
  font-weight: 700;
  margin-left: ${spacing.sm}px;
`;

export const List = styled.FlatList`
  flex: 1;
`;

export const Center = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;