<div align="center">

<img src="./assets/icon.png" alt="Spotify Mobile Clone" width="140" />

# Spotify Mobile Clone — Music Catalog

**Catálogo de músicas completo com React Native + Expo: busca, favoritos, playlists, persistência local e player de áudio.**

<p>
  <a href="https://github.com/lexusDev/spotifyMobileClone/stargazers">
    <img src="https://img.shields.io/github/stars/lexusDev/spotifyMobileClone?style=for-the-badge&logo=github&color=gold" alt="Stars" />
  </a>
  <a href="https://github.com/lexusDev/spotifyMobileClone/network/members">
    <img src="https://img.shields.io/github/forks/lexusDev/spotifyMobileClone?style=for-the-badge&logo=github&color=blue" alt="Forks" />
  </a>
  <a href="https://github.com/lexusDev/spotifyMobileClone/issues">
    <img src="https://img.shields.io/github/issues/lexusDev/spotifyMobileClone?style=for-the-badge&logo=github&color=orange" alt="Issues" />
  </a>
  <a href="https://github.com/lexusDev/spotifyMobileClone/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/lexusDev/spotifyMobileClone?style=for-the-badge&color=green" alt="License" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Expo_SDK-58-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo SDK 58" />
  <img src="https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React Native 0.88" />
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/styled--components-6.7-DB7093?style=for-the-badge&logo=styled-components&logoColor=white" alt="styled-components" />
  <img src="https://img.shields.io/badge/React_Navigation-7-7B61FF?style=for-the-badge&logo=react&logoColor=white" alt="React Navigation" />
  <img src="https://img.shields.io/badge/expo--audio-58-4B4BFF?style=for-the-badge" alt="expo-audio" />
</p>

<p>
  <a href="https://lexusdev.github.io/spotifyMobileClone/">
    <img src="https://img.shields.io/badge/🚀_Deploy-Web_App-1DB954?style=for-the-badge" alt="Deploy" />
  </a>
  <img src="https://img.shields.io/badge/API-iTunes_Search_API-FA243C?style=for-the-badge&logo=apple&logoColor=white" alt="iTunes API" />
  <img src="https://img.shields.io/badge/Platforms-Android%20%7C%20iOS%20%7C%20Web-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Platforms" />
</p>

</div>

---

## ✨ Funcionalidades

- 🔎 **Busca** de músicas e álbuns (API iTunes Search, sem chave)
- ❤️ **Favoritos** com persistência local
- 📝 **Playlists** — criar, renomear, excluir e adicionar faixas
- 🎵 **Reprodução de áudio** real (prévias de 30s) com `expo-audio`
- ⏭️ **Player global** — mini player + tela "Tocando agora" com seek
- 💾 **Persistência local** com AsyncStorage (favoritos e playlists)
- 🧭 **Navegação** por abas + pilha (React Navigation 7)
- 🎨 **Interface elaborada** no estilo Spotify (tema escuro, gradientes, cards)

---

## 🧭 Índice

- [Stack](#-stack)
- [Arquitetura](#-arquitetura)
- [Gerenciamento de estado](#-gerenciamento-de-estado)
- [Fluxo de dados](#-fluxo-de-dados)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Começando](#-começando)
- [Scripts](#-scripts)
- [Deploy](#-deploy)
- [API](#-api)
- [Roadmap](#-roadmap)
- [Licença](#-licença)

---

## 🧰 Stack

| Camada | Tecnologia | Versão |
| --- | --- | --- |
| Runtime | [Expo](https://expo.dev) | `~58.1.1` |
| UI | [React Native](https://reactnative.dev) | `0.88.1` |
| Linguagem | [React](https://react.dev) | `19.3.0` |
| Web | [React Native Web](https://necolas.github.io/react-native-web) | `^0.21.4` |
| Navegação | [React Navigation](https://reactnavigation.org) | `^7.x` |
| Áudio | [expo-audio](https://docs.expo.dev/versions/latest/sdk/audio) | `~58.0.12` |
| Persistência | [AsyncStorage](https://react-native-async-storage.github.io) | `2.2.0` |
| Estilização | [styled-components](https://styled-components.com) | `^6.7.0` |
| Ícones | [@expo/vector-icons](https://docs.expo.dev/guides/icons) | `^15.0.2` |
| Dados | iTunes Search API | REST |

---

## 🏗️ Arquitetura

```mermaid
flowchart TD
    App["App.js"] --> SP["SafeAreaProvider"]
    SP --> LP["LibraryProvider<br/>(favoritos + playlists)"]
    LP --> PP["PlayerProvider<br/>(expo-audio)"]
    PP --> NC["NavigationContainer"]
    NC --> Root["RootNavigator"]

    Root --> Tabs["Bottom Tabs"]
    Root --> NowPlaying["NowPlaying (modal)"]
    Root --> AlbumDetail["AlbumDetail"]
    Root --> PlaylistDetail["PlaylistDetail"]

    Tabs --> Home["Home"]
    Tabs --> Search["Search"]
    Tabs --> Favorites["Favorites"]
    Tabs --> Playlists["Playlists"]

    Home --> Api["services/api.js"]
    Search --> Api
    AlbumDetail --> Api
    Api --> iTunes[("iTunes API")]

    LibraryProvider --> Store[("AsyncStorage")]
    PlayerProvider --> Audio[("expo-audio")]
```

### 🧭 Navegação

```mermaid
flowchart LR
    Root --> Tabs
    Tabs --> Home
    Tabs --> Search
    Tabs --> Favorites
    Tabs --> Playlists
    Playlists --> PlaylistDetail
    Search --> AlbumDetail
    Home --> NowPlaying
    Search --> NowPlaying
    Favorites --> NowPlaying
    PlaylistDetail --> NowPlaying
    AlbumDetail --> NowPlaying
```

---

## 🧠 Gerenciamento de estado

Dois providers globais, cada um com responsabilidade única:

```mermaid
flowchart TD
    subgraph Library["LibraryContext (useReducer + AsyncStorage)"]
      L1["favorites: Track[]"]
      L2["playlists: Playlist[]"]
      L3["toggleFavorite / addToPlaylist / ..."]
      L1 --> L3
      L2 --> L3
    end

    subgraph Player["PlayerContext (expo-audio)"]
      P1["queue + index"]
      P2["status (playing, currentTime, duration)"]
      P3["playTrack / toggle / next / prev / seek"]
      P1 --> P3
      P2 --> P3
    end

    UI["Telas / Componentes"] --> L3
    UI --> P3
```

- **LibraryContext** — `useReducer` com ações tipadas; persiste no `AsyncStorage` a cada mudança (chave `@spotify_clone/library_v1`).
- **PlayerContext** — envolve `useAudioPlayer` do `expo-audio`, mantendo fila e índice; auto-avança ao terminar a faixa.

---

## 🔁 Fluxo de dados

```mermaid
sequenceDiagram
    participant U as Usuário
    participant S as Search
    participant API as iTunes API
    participant Lib as LibraryContext
    participant P as PlayerContext
    participant AS as AsyncStorage

    U->>S: digita termo
    S->>API: search(term)
    API-->>S: tracks/albums
    U->>S: curte / adiciona à playlist
    S->>Lib: toggleFavorite / addToPlaylist
    Lib->>AS: persiste JSON
    U->>S: toca faixa
    S->>P: playTrack(track, list)
    P->>P: player.replace(preview)
    P->>P: play()
```

---

## 📁 Estrutura de pastas

```
spotifyMobileClone/
├── assets/
├── src/
│   ├── components/
│   │   ├── AddToPlaylistModal/
│   │   ├── EmptyState/
│   │   ├── MediaCard/
│   │   ├── MiniPlayer/
│   │   └── SongRow/
│   ├── navigation/
│   │   ├── RootNavigator.js
│   │   └── CustomTabBar.js
│   ├── pages/
│   │   ├── Home/
│   │   ├── Search/
│   │   ├── Favorites/
│   │   ├── Playlists/
│   │   ├── PlaylistDetail/
│   │   ├── AlbumDetail/
│   │   └── NowPlaying/
│   ├── player/PlayerContext.js
│   ├── services/api.js
│   ├── store/LibraryContext.js
│   └── theme/colors.js
├── App.js
├── app.json
└── package.json
```

---

## 🚀 Começando

### Pré-requisitos

- **Node.js** 20+ (recomendado 22)
- **Yarn** 1.22+ (ou npm)
- App **Expo Go** (Android/iOS) ou emulador

### Instalação

```bash
git clone https://github.com/lexusDev/spotifyMobileClone.git
cd spotifyMobileClone
yarn install
yarn start
```

Escaneie o QR Code com o **Expo Go** ou pressione `a` / `i` / `w`.

---

## 📜 Scripts

| Comando | Descrição |
| --- | --- |
| `yarn start` | Inicia o Metro Bundler |
| `yarn android` | Abre no Android |
| `yarn ios` | Abre no iOS |
| `yarn web` | Abre no navegador |
| `npx expo export --platform web` | Build estático em `dist/` |

---

## 🌐 Deploy

Publicação automática da versão **Web** no **GitHub Pages** via GitHub Actions a cada push na `main`.

<div align="center">

**🔗 [Acessar a demonstração](https://lexusdev.github.io/spotifyMobileClone/)**

</div>

### Deploy manual (Vercel / Netlify / Pages)

```bash
npx expo export --platform web
# publique a pasta dist/
```

- **Build command:** `npx expo export --platform web`
- **Output directory:** `dist`

---

## 📡 API

Usa a **iTunes Search API** (pública, sem autenticação, com CORS liberado):

- Buscar faixas: `GET /search?term=...&entity=song&media=music`
- Buscar álbuns: `GET /search?term=...&entity=album`
- Faixas de um álbum: `GET /lookup?id=<collectionId>&entity=song`

As **prévias de 30s** (`previewUrl`) são usadas como áudio de demonstração.

---

## 🗺️ Roadmap

- [ ] Login com Spotify OAuth
- [ ] Tela de configurações e tema claro
- [ ] Fila de reprodução editável
- [ ] Testes (Jest + React Native Testing Library)
- [ ] Download/offline com `expo-file-system`

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](./LICENSE).

<div align="center">

<sub>Feito com ❤️ e ☕ por <a href="https://github.com/lexusDev">lexusDev</a></sub>

</div>