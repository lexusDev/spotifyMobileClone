import styled from 'styled-components/native';
import { colors, spacing } from '../../theme/colors';

export const Safe = styled.SafeAreaView`
  flex: 1;
  background-color: ${colors.background};
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  padding: ${spacing.md}px ${spacing.lg}px;
`;

export const HeaderBtn = styled.TouchableOpacity`
  padding: ${spacing.sm}px;
`;

export const HeaderLabel = styled.Text`
  color: ${colors.textMuted};
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-left: auto;
  margin-right: auto;
`;

export const Body = styled.View`
  flex: 1;
  padding: 0 ${spacing.xl}px;
  justify-content: center;
`;

export const Art = styled.Image`
  width: 100%;
  aspect-ratio: 1;
  border-radius: 12px;
  background-color: ${colors.surfaceLight};
`;

export const Meta = styled.View`
  margin-top: ${spacing.xl}px;
  flex-direction: row;
  align-items: center;
`;

export const MetaInfo = styled.View`
  flex: 1;
`;

export const Title = styled.Text`
  color: ${colors.text};
  font-size: 22px;
  font-weight: 800;
`;

export const Artist = styled.Text`
  color: ${colors.textMuted};
  font-size: 15px;
  margin-top: ${spacing.xs}px;
`;

export const Heart = styled.TouchableOpacity`
  padding: ${spacing.sm}px;
`;

export const ProgressWrap = styled.View`
  margin-top: ${spacing.lg}px;
`;

export const Bar = styled.View`
  height: 6px;
  border-radius: 3px;
  background-color: ${colors.surfaceLight};
  overflow: hidden;
`;

export const Fill = styled.View`
  height: 6px;
  border-radius: 3px;
  background-color: ${colors.text};
  width: ${(p) => `${p.ratio * 100}%`};
`;

export const Times = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: ${spacing.sm}px;
`;

export const Time = styled.Text`
  color: ${colors.textMuted};
  font-size: 11px;
`;

export const Controls = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: ${spacing.xl}px 0;
`;

export const MainBtn = styled.TouchableOpacity`
  width: 68px;
  height: 68px;
  border-radius: 34px;
  background-color: ${colors.text};
  align-items: center;
  justify-content: center;
`;

export const SideBtn = styled.TouchableOpacity`
  padding: ${spacing.md}px;
`;

export const AddBtn = styled.TouchableOpacity`
  align-self: center;
  flex-direction: row;
  align-items: center;
  padding: ${spacing.sm}px ${spacing.md}px;
  border-radius: 20px;
  border-width: 1px;
  border-color: ${colors.border};
`;

export const AddText = styled.Text`
  color: ${colors.text};
  font-weight: 600;
  margin-left: ${spacing.sm}px;
`;