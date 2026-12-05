import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Overlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.6);
  justify-content: flex-end;
`;

export const Sheet = styled.View`
  background-color: ${colors.surface};
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  padding: ${spacing.lg}px;
  max-height: 80%;
`;

export const Handle = styled.View`
  width: 40px;
  height: 4px;
  border-radius: 2px;
  background-color: ${colors.border};
  align-self: center;
  margin-bottom: ${spacing.md}px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 18px;
  font-weight: 700;
  margin-bottom: ${spacing.md}px;
`;

export const Row = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: ${spacing.md}px 0;
`;

export const RowIcon = styled.View`
  width: 44px;
  height: 44px;
  border-radius: 4px;
  background-color: ${colors.surfaceLight};
  align-items: center;
  justify-content: center;
`;

export const RowText = styled.Text`
  color: ${colors.text};
  font-size: 15px;
  margin-left: ${spacing.md}px;
  flex: 1;
`;

export const CreateRow = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: ${spacing.md}px 0;
  margin-top: ${spacing.sm}px;
  border-top-width: 1px;
  border-top-color: ${colors.border};
`;

export const CreateText = styled.Text`
  color: ${colors.highlight};
  font-size: 15px;
  font-weight: 600;
  margin-left: ${spacing.md}px;
`;

export const Input = styled.TextInput`
  background-color: ${colors.surfaceLight};
  color: ${colors.text};
  border-radius: 6px;
  padding: ${spacing.md}px;
  margin-top: ${spacing.md}px;
`;

export const Cancel = styled.TouchableOpacity`
  align-items: center;
  padding: ${spacing.md}px;
  margin-top: ${spacing.sm}px;
`;

export const CancelText = styled.Text`
  color: ${colors.textMuted};
  font-size: 15px;
  font-weight: 600;
`;