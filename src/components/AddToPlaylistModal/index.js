import React, { useEffect, useState } from 'react';
import { Modal, Alert } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Overlay,
  Sheet,
  Handle,
  Title,
  Row,
  RowIcon,
  RowText,
  CreateRow,
  CreateText,
  Input,
  Cancel,
  CancelText,
} from './styles';

import { useLibrary } from '../../store/LibraryContext';
import { colors } from '../../theme/colors';

export default function AddToPlaylistModal({ visible, track, onClose }) {
  const { playlists, addToPlaylist, addPlaylist } = useLibrary();
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    if (!visible) {
      setCreating(false);
      setName('');
    }
  }, [visible]);

  const handleAdd = (playlistId) => {
    if (!track) return;
    addToPlaylist(playlistId, track);
    onClose();
  };

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    addPlaylist(trimmed);
    setCreating(false);
    setName('');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Overlay>
        <Sheet>
          <Handle />
          <Title>Adicionar a uma playlist</Title>

          {playlists.length === 0 && !creating ? (
            <RowText style={{ marginLeft: 0, marginBottom: 8 }}>
              Você ainda não tem playlists.
            </RowText>
          ) : null}

          {playlists.map((p) => (
            <Row key={p.id} onPress={() => handleAdd(p.id)}>
              <RowIcon>
                <Icon name="list" size={18} color={colors.textMuted} />
              </RowIcon>
              <RowText numberOfLines={1}>{p.name}</RowText>
              <Icon
                name="plus"
                size={16}
                color={colors.textMuted}
                style={{ marginRight: 8 }}
              />
            </Row>
          ))}

          {creating ? (
            <>
              <Input
                placeholder="Nome da playlist"
                placeholderTextColor={colors.textDim}
                value={name}
                onChangeText={setName}
                autoFocus
                onSubmitEditing={handleCreate}
                returnKeyType="done"
              />
              <CreateRow onPress={handleCreate}>
                <Icon name="check" size={18} color={colors.highlight} />
                <CreateText>Criar playlist</CreateText>
              </CreateRow>
            </>
          ) : (
            <CreateRow onPress={() => setCreating(true)}>
              <Icon name="plus-circle" size={18} color={colors.highlight} />
              <CreateText>Nova playlist</CreateText>
            </CreateRow>
          )}

          <Cancel onPress={onClose}>
            <CancelText>Cancelar</CancelText>
          </Cancel>
        </Sheet>
      </Overlay>
    </Modal>
  );
}