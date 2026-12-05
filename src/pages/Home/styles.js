import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Safe = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.background};
`;

export const Flat = styled.FlatList`
  flex: 1;
`;

export const Header = styled.View`
  padding: ${spacing.lg}px ${spacing.lg}px ${spacing.sm}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 26px;
  font-weight: 800;
`;

export const Subtitle = styled.Text`
  color: ${colors.textMuted};
  font-size: 14px;
  margin-top: ${spacing.xs}px;
`;

export const SectionTitle = styled.Text`
  color: ${colors.text};
  font-size: 18px;
  font-weight: 700;
  margin: ${spacing.lg}px ${spacing.lg}px ${spacing.sm}px;
`;

export const Row = styled.View`
  padding-left: ${spacing.lg}px;
`;

export const Loading = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const LoadingText = styled.Text`
  color: ${colors.textMuted};
  margin-top: ${spacing.md}px;
`;