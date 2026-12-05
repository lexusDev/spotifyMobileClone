import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@spotify_clone/library_v1';

const LibraryContext = createContext(null);

const initialState = {
  favorites: [],
  playlists: [],
  hydrated: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };

    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.some((t) => t.id === action.track.id);
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((t) => t.id !== action.track.id)
          : [action.track, ...state.favorites],
      };
    }

    case 'ADD_PLAYLIST': {
      const playlist = {
        id: `pl_${Date.now()}`,
        name: action.name,
        tracks: [],
      };
      return { ...state, playlists: [playlist, ...state.playlists] };
    }

    case 'RENAME_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map((p) =>
          p.id === action.id ? { ...p, name: action.name } : p
        ),
      };

    case 'DELETE_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.filter((p) => p.id !== action.id),
      };

    case 'ADD_TO_PLAYLIST': {
      return {
        ...state,
        playlists: state.playlists.map((p) => {
          if (p.id !== action.playlistId) return p;
          if (p.tracks.some((t) => t.id === action.track.id)) return p;
          return { ...p, tracks: [action.track, ...p.tracks] };
        }),
      };
    }

    case 'REMOVE_FROM_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map((p) =>
          p.id === action.playlistId
            ? { ...p, tracks: p.tracks.filter((t) => t.id !== action.trackId) }
            : p
        ),
      };

    default:
      return state;
  }
}

export function LibraryProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const hydratedRef = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          dispatch({
            type: 'HYDRATE',
            payload: {
              favorites: parsed.favorites ?? [],
              playlists: parsed.playlists ?? [],
            },
          });
        } else {
          dispatch({ type: 'HYDRATE', payload: {} });
        }
      } catch (e) {
        dispatch({ type: 'HYDRATE', payload: {} });
      }
    })();
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    hydratedRef.current = true;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ favorites: state.favorites, playlists: state.playlists })
    ).catch(() => {});
  }, [state.favorites, state.playlists, state.hydrated]);

  const value = useMemo(() => {
    const isFavorite = (id) => state.favorites.some((t) => t.id === id);
    return {
      favorites: state.favorites,
      playlists: state.playlists,
      hydrated: state.hydrated,
      isFavorite,
      toggleFavorite: (track) =>
        dispatch({ type: 'TOGGLE_FAVORITE', track }),
      addPlaylist: (name) => dispatch({ type: 'ADD_PLAYLIST', name }),
      renamePlaylist: (id, name) =>
        dispatch({ type: 'RENAME_PLAYLIST', id, name }),
      deletePlaylist: (id) => dispatch({ type: 'DELETE_PLAYLIST', id }),
      addToPlaylist: (playlistId, track) =>
        dispatch({ type: 'ADD_TO_PLAYLIST', playlistId, track }),
      removeFromPlaylist: (playlistId, trackId) =>
        dispatch({ type: 'REMOVE_FROM_PLAYLIST', playlistId, trackId }),
    };
  }, [state]);

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
}