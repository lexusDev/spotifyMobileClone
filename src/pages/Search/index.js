import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome5';

import {
  Safe,
  Header,
  Title,
  SearchBox,
  Input,
  Tabs,
  Tab,
  TabText,
  List,
  Grid,
  Center,
  Hint,
} from './styles';

import SongRow from '../../components/SongRow';
import MediaCard from '../../components/MediaCard';
import EmptyState from '../../components/EmptyState';
import AddToPlaylistModal from '../../components/AddToPlaylistModal';
import { musicApi } from '../../services/api';
import { colors } from '../../theme/colors';

export default function Search({ navigation }) {
  const [term, setTerm] = useState('');
  const [tab, setTab] = useState('songs');
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [addTrack, setAddTrack] = useState(null);

  useEffect(() => {
    const q = term.trim();
    if (q.length < 2) {
      setSongs([]);
      setAlbums([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    const id = setTimeout(async () => {
      try {
        const [s, a] = await Promise.all([
          musicApi.searchSongs(q, 30),
          musicApi.searchAlbums(q, 30),
        ]);
        setSongs(s);
        setAlbums(a);
        setSearched(true);
      } catch (e) {
        setSongs([]);
        setAlbums([]);
        setSearched(true);
      } finally {
        setLoading(false);
      }
    }, 400);
    return () => clearTimeout(id);
  }, [term]);

  const openAlbum = (album) => {
    navigation.navigate('AlbumDetail', { album });
  };

  return (
    <Safe>
      <Header>
        <Title>Buscar</Title>
        <SearchBox>
          <Icon
            name="search"
            size={16}
            color={colors.textMuted}
            style={{ marginRight: 8 }}
          />
          <Input
            placeholder="Artistas, álbuns ou músicas"
            placeholderTextColor={colors.textDim}
            value={term}
            onChangeText={setTerm}
            returnKeyType="search"
            autoCorrect={false}
          />
        </SearchBox>
      </Header>

      <Tabs>
        <Tab active={tab === 'songs'} onPress={() => setTab('songs')}>
          <TabText active={tab === 'songs'}>Músicas</TabText>
        </Tab>
        <Tab active={tab === 'albums'} onPress={() => setTab('albums')}>
          <TabText active={tab === 'albums'}>Álbuns</TabText>
        </Tab>
      </Tabs>

      {loading ? (
        <Center>
          <ActivityIndicator color={colors.highlight} size="large" />
        </Center>
      ) : !searched ? (
        <Center>
          <Hint>
            Busque por um artista, álbum ou música para começar a ouvir.
          </Hint>
        </Center>
      ) : tab === 'songs' ? (
        songs.length === 0 ? (
          <EmptyState
            icon="search"
            title="Nada encontrado"
            message="Tente outro termo de busca."
          />
        ) : (
          <List
            data={songs}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
            renderItem={({ item }) => (
              <SongRow track={item} onAdd={setAddTrack} />
            )}
          />
        )
      ) : albums.length === 0 ? (
        <EmptyState
          icon="compact-disc"
          title="Nenhum álbum"
          message="Tente outro termo de busca."
        />
      ) : (
        <Grid
          data={albums}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ paddingHorizontal: 8 }}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => (
            <View style={{ padding: 8 }}>
              <MediaCard item={item} onPress={openAlbum} />
            </View>
          )}
        />
      )}

      <AddToPlaylistModal
        visible={!!addTrack}
        track={addTrack}
        onClose={() => setAddTrack(null)}
      />
    </Safe>
  );
}