import React, { useState } from 'react';
import { Modal, Alert } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Safe,
  Header,
  Title,
  CreateBtn,
  List,
  Row,
  Art,
  Info,
  Name,
  Meta,
  ModalOverlay,
  ModalCard,
  ModalTitle,
  Input,
  ModalActions,
  Btn,
  BtnText,
} from './styles';

import EmptyState from '../../components/EmptyState';
import { useLibrary } from '../../store/LibraryContext';
import { colors } from '../../theme/colors';

export default function Playlists({ navigation }) {
  const { playlists, addPlaylist, deletePlaylist } = useLibrary();
  const [modal, setModal] = useState(false);
  const [name, setName] = useState('');

  const create = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    addPlaylist(trimmed);
    setName('');
    setModal(false);
  };

  const confirmDelete = (p) => {
    Alert.alert('Excluir playlist', `Deseja excluir "${p.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => deletePlaylist(p.id),
      },
    ]);
  };

  return (
    <Safe>
      <Header>
        <Title>Playlists</Title>
        <CreateBtn onPress={() => setModal(true)}>
          <Icon name="plus" size={20} color={colors.black} />
        </CreateBtn>
      </Header>

      {playlists.length === 0 ? (
        <EmptyState
          icon="list"
          title="Nenhuma playlist"
          message="Crie uma playlist e adicione suas músicas favoritas."
        />
      ) : (
        <List
          data={playlists}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => (
            <Row
              onPress={() =>
                navigation.navigate('PlaylistDetail', { playlistId: item.id })
              }
              onLongPress={() => confirmDelete(item)}
            >
              <Art>
                <Icon name="list" size={22} color={colors.textMuted} />
              </Art>
              <Info>
                <Name numberOfLines={1}>{item.name}</Name>
                <Meta>
                  {item.tracks.length} música
                  {item.tracks.length !== 1 ? 's' : ''}
                </Meta>
              </Info>
              <Icon
                name="chevron-right"
                size={16}
                color={colors.textDim}
              />
            </Row>
          )}
        />
      )}

      <Modal
        visible={modal}
        transparent
        animationType="fade"
        onRequestClose={() => setModal(false)}
      >
        <ModalOverlay>
          <ModalCard>
            <ModalTitle>Nova playlist</ModalTitle>
            <Input
              placeholder="Nome da playlist"
              placeholderTextColor={colors.textDim}
              value={name}
              onChangeText={setName}
              autoFocus
              onSubmitEditing={create}
              returnKeyType="done"
            />
            <ModalActions>
              <Btn onPress={() => setModal(false)}>
                <BtnText>Cancelar</BtnText>
              </Btn>
              <Btn onPress={create}>
                <BtnText primary>Criar</BtnText>
              </Btn>
            </ModalActions>
          </ModalCard>
        </ModalOverlay>
      </Modal>
    </Safe>
  );
}