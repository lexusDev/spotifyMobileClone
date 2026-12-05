import styled from 'styled-components/native';
import { colors } from '../../theme/colors';

export const Container = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 32px;
`;

export const IconCircle = styled.View`
  width: 72px;
  height: 72px;
  border-radius: 36px;
  background-color: ${colors.surfaceLight};
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 17px;
  font-weight: 700;
  text-align: center;
`;

export const Message = styled.Text`
  color: ${colors.textMuted};
  font-size: 13px;
  text-align: center;
  margin-top: 8px;
`;