import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Safe = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.background};
`;

export const Header = styled.View`
  padding: ${spacing.lg}px;
`;

export const Back = styled.TouchableOpacity`
  margin-bottom: ${spacing.md}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 28px;
  font-weight: 800;
`;

export const Subtitle = styled.Text`
  color: ${colors.textMuted};
  font-size: 14px;
  margin-top: ${spacing.xs}px;
`;

export const PlayAll = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  background-color: ${colors.highlight};
  padding: ${spacing.sm}px ${spacing.lg}px;
  border-radius: 24px;
  margin-top: ${spacing.md}px;
`;

export const PlayAllText = styled.Text`
  color: ${colors.black};
  font-weight: 700;
  margin-left: ${spacing.sm}px;
`;

export const List = styled.FlatList`
  flex: 1;
`;