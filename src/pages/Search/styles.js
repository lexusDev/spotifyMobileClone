import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Safe = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.background};
`;

export const Header = styled.View`
  padding: ${spacing.md}px ${spacing.lg}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 26px;
  font-weight: 800;
`;

export const SearchBox = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${colors.surfaceLight};
  border-radius: 8px;
  padding: 0 ${spacing.md}px;
  margin-top: ${spacing.md}px;
`;

export const Input = styled.TextInput`
  flex: 1;
  color: ${colors.text};
  padding: ${spacing.md}px 0;
  font-size: 15px;
`;

export const Tabs = styled.View`
  flex-direction: row;
  padding: 0 ${spacing.lg}px;
  margin-bottom: ${spacing.sm}px;
`;

export const Tab = styled.TouchableOpacity`
  padding: ${spacing.sm}px ${spacing.md}px;
  margin-right: ${spacing.sm}px;
  border-radius: 20px;
  background-color: ${(p) =>
    p.active ? colors.highlight : colors.surfaceLight};
`;

export const TabText = styled.Text`
  color: ${(p) => (p.active ? colors.black : colors.textMuted)};
  font-weight: 600;
  font-size: 14px;
`;

export const List = styled.FlatList`
  flex: 1;
`;

export const Grid = styled.FlatList`
  flex: 1;
`;

export const Center = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const Hint = styled.Text`
  color: ${colors.textMuted};
  font-size: 14px;
  text-align: center;
  padding: 0 ${spacing.xl}px;
`;