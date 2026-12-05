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
  justify-content: space-between;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 26px;
  font-weight: 800;
`;

export const CreateBtn = styled.TouchableOpacity`
  background-color: ${colors.highlight};
  width: 44px;
  height: 44px;
  border-radius: 22px;
  align-items: center;
  justify-content: center;
`;

export const List = styled.FlatList`
  flex: 1;
`;

export const Row = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: ${spacing.md}px ${spacing.lg}px;
`;

export const Art = styled.View`
  width: 56px;
  height: 56px;
  border-radius: 6px;
  background-color: ${colors.surfaceLight};
  align-items: center;
  justify-content: center;
`;

export const Info = styled.View`
  margin-left: ${spacing.md}px;
  flex: 1;
`;

export const Name = styled.Text`
  color: ${colors.text};
  font-size: 16px;
  font-weight: 600;
`;

export const Meta = styled.Text`
  color: ${colors.textMuted};
  font-size: 12px;
  margin-top: 2px;
`;

export const ModalOverlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.6);
  align-items: center;
  justify-content: center;
  padding: ${spacing.xl}px;
`;

export const ModalCard = styled.View`
  background-color: ${colors.surface};
  border-radius: 12px;
  padding: ${spacing.lg}px;
  width: 100%;
`;

export const ModalTitle = styled.Text`
  color: ${colors.text};
  font-size: 18px;
  font-weight: 700;
  margin-bottom: ${spacing.md}px;
`;

export const Input = styled.TextInput`
  background-color: ${colors.surfaceLight};
  color: ${colors.text};
  border-radius: 6px;
  padding: ${spacing.md}px;
`;

export const ModalActions = styled.View`
  flex-direction: row;
  justify-content: flex-end;
  margin-top: ${spacing.md}px;
`;

export const Btn = styled.TouchableOpacity`
  padding: ${spacing.sm}px ${spacing.md}px;
  margin-left: ${spacing.sm}px;
`;

export const BtnText = styled.Text`
  color: ${(p) => (p.primary ? colors.highlight : colors.textMuted)};
  font-weight: 700;
`;