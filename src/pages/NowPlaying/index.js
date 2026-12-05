import React, { useRef, useState } from 'react';
import { Pressable } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Safe,
  Header,
  HeaderBtn,
  HeaderLabel,
  Body,
  Art,
  Meta,
  MetaInfo,
  Title,
  Artist,
  Heart,
  ProgressWrap,
  Bar,
  Fill,
  Times,
  Time,
  Controls,
  MainBtn,
  SideBtn,
  AddBtn,
  AddText,
} from './styles';

import EmptyState from '../../components/EmptyState';
import AddToPlaylistModal from '../../components/AddToPlaylistModal';
import { usePlayer } from '../../player/PlayerContext';
import { useLibrary } from '../../store/LibraryContext';
import { colors } from '../../theme/colors';

function fmt(sec) {
  if (!sec || sec < 0 || !isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function NowPlaying({ navigation }) {
  const { current, status, playing, toggle, next, prev, seek } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();
  const [addTrack, setAddTrack] = useState(null);
  const barWidth = useRef(0);

  const duration = status.duration || 0;
  const position = status.currentTime || 0;
  const ratio = duration > 0 ? Math.min(position / duration, 1) : 0;

  const onSeek = (evt) => {
    if (!duration || !barWidth.current) return;
    const x = evt.nativeEvent.locationX;
    const nextRatio = Math.max(0, Math.min(x / barWidth.current, 1));
    seek(nextRatio * duration);
  };

  if (!current) {
    return (
      <Safe>
        <Header>
          <HeaderBtn onPress={() => navigation.goBack()}>
            <Icon name="chevron-down" size={22} color={colors.text} />
          </HeaderBtn>
        </Header>
        <EmptyState
          icon="music"
          title="Nada tocando"
          message="Escolha uma música para começar."
        />
      </Safe>
    );
  }

  const favorite = isFavorite(current.id);

  return (
    <Safe>
      <Header>
        <HeaderBtn onPress={() => navigation.goBack()}>
          <Icon name="chevron-down" size={22} color={colors.text} />
        </HeaderBtn>
        <HeaderLabel>Tocando agora</HeaderLabel>
        <HeaderBtn onPress={() => setAddTrack(current)}>
          <Icon name="ellipsis-v" size={20} color={colors.text} />
        </HeaderBtn>
      </Header>

      <Body>
        <Art source={{ uri: current.artwork }} />

        <Meta>
          <MetaInfo>
            <Title numberOfLines={1}>{current.title}</Title>
            <Artist numberOfLines={1}>{current.artist}</Artist>
          </MetaInfo>
          <Heart onPress={() => toggleFavorite(current)}>
            <Icon
              name="heart"
              size={24}
              solid={favorite}
              regular={!favorite}
              color={favorite ? colors.highlight : colors.text}
            />
          </Heart>
        </Meta>

        <ProgressWrap>
          <Pressable
            onPress={onSeek}
            onLayout={(e) => {
              barWidth.current = e.nativeEvent.layout.width;
            }}
          >
            <Bar>
              <Fill ratio={ratio} />
            </Bar>
          </Pressable>
          <Times>
            <Time>{fmt(position)}</Time>
            <Time>{fmt(duration)}</Time>
          </Times>
        </ProgressWrap>

        <Controls>
          <SideBtn onPress={prev}>
            <Icon name="step-backward" size={26} color={colors.text} />
          </SideBtn>
          <MainBtn onPress={toggle}>
            <Icon
              name={playing ? 'pause' : 'play'}
              size={28}
              color={colors.black}
            />
          </MainBtn>
          <SideBtn onPress={next}>
            <Icon name="step-forward" size={26} color={colors.text} />
          </SideBtn>
        </Controls>

        <AddBtn onPress={() => setAddTrack(current)}>
          <Icon name="plus-circle" size={18} color={colors.text} />
          <AddText>Adicionar à playlist</AddText>
        </AddBtn>
      </Body>

      <AddToPlaylistModal
        visible={!!addTrack}
        track={addTrack}
        onClose={() => setAddTrack(null)}
      />
    </Safe>
  );
}