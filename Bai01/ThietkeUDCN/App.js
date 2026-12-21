import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const MOODS = ['Tất cả', 'Yêu thích', 'Chill', 'Tập trung', 'Năng lượng'];
const FORM_MOODS = ['Chill', 'Tập trung', 'Năng lượng'];

const COLOR_THEMES = [
  { primary: '#7C3AED', soft: '#EDE9FE', border: '#DDD6FE', tagText: '#5B21B6', symbol: '◈' },
  { primary: '#EC4899', soft: '#FCE7F3', border: '#FBCFE8', tagText: '#9D174D', symbol: '✦' },
  { primary: '#0EA5E9', soft: '#E0F2FE', border: '#BAE6FD', tagText: '#075985', symbol: '♪' },
  { primary: '#F59E0B', soft: '#FEF3C7', border: '#FDE68A', tagText: '#92400E', symbol: '☀' },
  { primary: '#10B981', soft: '#D1FAE5', border: '#A7F3D0', tagText: '#065F46', symbol: '✺' },
];

const INITIAL_SONGS = [
  {
    id: '1',
    title: 'Golden Hour Waves',
    artist: 'Solaris & Mia',
    album: 'Sunlit Frequencies',
    durationSec: 214,
    currentSec: 88,
    mood: 'Chill',
    favorite: true,
    themeIndex: 3,
  },
  {
    id: '2',
    title: 'Deep Focus Prism',
    artist: 'Studio Kumo',
    album: 'Clear Mind Sessions',
    durationSec: 246,
    currentSec: 62,
    mood: 'Tập trung',
    favorite: true,
    themeIndex: 0,
  },
  {
    id: '3',
    title: 'Electric Pulse Run',
    artist: 'Nova Beat Lab',
    album: 'High Voltage',
    durationSec: 185,
    currentSec: 34,
    mood: 'Năng lượng',
    favorite: false,
    themeIndex: 1,
  },
  {
    id: '4',
    title: 'Skyline Breeze',
    artist: 'Harbor Echo',
    album: 'Afternoon Cloud',
    durationSec: 202,
    currentSec: 120,
    mood: 'Chill',
    favorite: false,
    themeIndex: 2,
  },
];

const formatTime = (sec = 0) => {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const TopBar = ({ ownerName, totalSongs, isFormOpen, onToggleForm }) => (
  <View style={styles.topBar}>
    <View>
      <View style={styles.logoRow}>
        <View style={[styles.logoSwatch, { backgroundColor: '#7C3AED' }]} />
        <View style={[styles.logoSwatch, { backgroundColor: '#EC4899' }]} />
        <View style={[styles.logoSwatch, { backgroundColor: '#0EA5E9' }]} />
        <Text style={styles.logoText}>SoundShelf</Text>
      </View>
      <Text style={styles.subGreeting}>
        Không gian nhạc của <Text style={styles.boldDark}>{ownerName}</Text> • {totalSongs} bản nhạc
      </Text>
    </View>

    <TouchableOpacity
      style={[styles.newBtn, isFormOpen && styles.newBtnActive]}
      onPress={onToggleForm}
      activeOpacity={0.85}
    >
      <Text style={[styles.newBtnText, isFormOpen && styles.newBtnTextActive]}>
        {isFormOpen ? 'Đóng' : '+ Thêm nhạc'}
      </Text>
    </TouchableOpacity>
  </View>
);

const AddSongPanel = ({
  visible,
  title,
  artist,
  album,
  mood,
  onChangeTitle,
  onChangeArtist,
  onChangeAlbum,
  onSelectMood,
  onSubmit,
}) => {
  if (!visible) return null;

  return (
    <View style={styles.formPanel}>
      <Text style={styles.panelTitle}>Thêm bài hát vào bộ sưu tập</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={onChangeTitle}
        placeholder="Tên bài hát *"
        placeholderTextColor="#94A3B8"
      />
      <View style={styles.twoCol}>
        <TextInput
          style={[styles.input, styles.flex1]}
          value={artist}
          onChangeText={onChangeArtist}
          placeholder="Nghệ sĩ"
          placeholderTextColor="#94A3B8"
        />
        <TextInput
          style={[styles.input, styles.flex1]}
          value={album}
          onChangeText={onChangeAlbum}
          placeholder="Album / Playlist"
          placeholderTextColor="#94A3B8"
        />
      </View>

      <View style={styles.formMoodRow}>
        {FORM_MOODS.map((item) => {
          const active = mood === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.choiceChip, active && styles.choiceChipActive]}
              onPress={() => onSelectMood(item)}
            >
              <Text style={[styles.choiceText, active && styles.choiceTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={onSubmit} activeOpacity={0.88}>
        <Text style={styles.saveBtnText}>Lưu bài hát</Text>
      </TouchableOpacity>
    </View>
  );
};

const FeaturedBanner = ({ currentSong, theme, onOpenExpanded }) => {
  if (!currentSong) return null;
  return (
    <TouchableOpacity
      style={[
        styles.heroCard,
        { backgroundColor: theme.soft, borderColor: theme.border },
      ]}
      onPress={onOpenExpanded}
      activeOpacity={0.9}
    >
      <View style={styles.heroTopRow}>
        <View style={[styles.moodPill, { backgroundColor: theme.primary }]}>
          <Text style={styles.moodPillText}>ĐANG NỔI BẬT • {currentSong.mood.toUpperCase()}</Text>
        </View>
        <Text style={[styles.expandHint, { color: theme.tagText }]}>Mở trình phát ↗</Text>
      </View>

      <View style={styles.heroBody}>
        <View style={[styles.heroArtwork, { backgroundColor: theme.primary }]}>
          <Text style={styles.heroArtworkSymbol}>{theme.symbol}</Text>
        </View>
        <View style={styles.heroTextGroup}>
          <Text style={styles.heroTitle} numberOfLines={1}>
            {currentSong.title}
          </Text>
          <Text style={styles.heroArtist} numberOfLines={1}>
            {currentSong.artist} • {currentSong.album}
          </Text>
          <Text style={[styles.heroMeta, { color: theme.tagText }]}>
            {formatTime(currentSong.currentSec)} / {formatTime(currentSong.durationSec)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const TrackCard = ({
  song,
  theme,
  isCurrent,
  isPlaying,
  onPlayOrToggle,
  onToggleFavorite,
}) => (
  <TouchableOpacity
    style={[
      styles.trackItem,
      isCurrent && { borderColor: theme.primary, backgroundColor: '#FFFFFF' },
    ]}
    onPress={() => onPlayOrToggle(song)}
    activeOpacity={0.86}
  >
    <View style={[styles.trackThumb, { backgroundColor: theme.soft, borderColor: theme.border }]}>
      <Text style={[styles.trackThumbText, { color: theme.primary }]}>
        {isCurrent && isPlaying ? '❚❚' : theme.symbol}
      </Text>
    </View>

    <View style={styles.trackInfo}>
      <Text style={[styles.trackName, isCurrent && { color: theme.primary }]} numberOfLines={1}>
        {song.title}
      </Text>
      <Text style={styles.trackSub} numberOfLines={1}>
        {song.artist} • {song.mood} • {formatTime(song.durationSec)}
      </Text>
    </View>

    <TouchableOpacity
      style={[
        styles.likeBtn,
        song.favorite && { backgroundColor: '#FCE7F3', borderColor: '#F9A8D4' },
      ]}
      onPress={() => onToggleFavorite(song.id)}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
    >
      <Text style={[styles.likeText, song.favorite && { color: '#DB2777' }]}>
        {song.favorite ? '♥' : '♡'}
      </Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

const MiniPlayerBar = ({
  song,
  theme,
  isPlaying,
  onTogglePlay,
  onOpenExpanded,
}) => {
  if (!song) return null;
  const ratio = Math.min(1, Math.max(0.05, song.currentSec / Math.max(1, song.durationSec)));

  return (
    <View style={styles.miniDock}>
      <TouchableOpacity
        style={styles.miniRow}
        onPress={onOpenExpanded}
        activeOpacity={0.9}
      >
        <View style={[styles.miniCover, { backgroundColor: theme.primary }]}>
          <Text style={styles.miniCoverText}>{theme.symbol}</Text>
        </View>

        <View style={styles.miniMeta}>
          <Text style={styles.miniTitle} numberOfLines={1}>
            {song.title}
          </Text>
          <Text style={styles.miniArtist} numberOfLines={1}>
            {song.artist} • {isPlaying ? 'Đang phát' : 'Tạm dừng'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.miniPlayCircle, { backgroundColor: theme.primary }]}
          onPress={onTogglePlay}
          activeOpacity={0.85}
        >
          <Text style={styles.miniPlayIcon}>{isPlaying ? '❚❚' : '▶'}</Text>
        </TouchableOpacity>
      </TouchableOpacity>

      <View style={styles.miniProgressBg}>
        <View
          style={[
            styles.miniProgressFill,
            { width: `${Math.round(ratio * 100)}%`, backgroundColor: theme.primary },
          ]}
        />
      </View>
    </View>
  );
};

const ExpandedPlayerModal = ({
  visible,
  song,
  theme,
  isPlaying,
  onClose,
  onTogglePlay,
  onPrev,
  onNext,
  onSeekRatio,
  onToggleFavorite,
}) => {
  const spinVal = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible || !isPlaying) {
      spinVal.stopAnimation();
      return;
    }

    const anim = Animated.loop(
      Animated.timing(spinVal, {
        toValue: 1,
        duration: 9000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    anim.start();
    return () => anim.stop();
  }, [visible, isPlaying, spinVal]);

  if (!song) return null;

  const rotateDeg = spinVal.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const ratio = Math.min(1, Math.max(0, song.currentSec / Math.max(1, song.durationSec)));
  const checkpoints = [0.15, 0.35, 0.55, 0.75, 0.9];

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={[styles.expandedContainer, { backgroundColor: theme.soft }]}>
        <View style={styles.expandedTop}>
          <TouchableOpacity style={styles.collapseBtn} onPress={onClose}>
            <Text style={styles.collapseText}>⌄ Thu gọn</Text>
          </TouchableOpacity>
          <View style={[styles.badgeLight, { backgroundColor: '#FFFFFF' }]}>
            <Text style={[styles.badgeLightText, { color: theme.tagText }]}>
              {song.mood}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.collapseBtn}
            onPress={() => onToggleFavorite(song.id)}
          >
            <Text style={[styles.collapseText, song.favorite && { color: '#DB2777' }]}>
              {song.favorite ? '♥ Lưu' : '♡ Lưu'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.artworkStage}>
          <Animated.View
            style={[
              styles.bigDisc,
              {
                backgroundColor: theme.primary,
                transform: [{ rotate: rotateDeg }],
              },
            ]}
          >
            <View style={styles.discInnerRing}>
              <Text style={styles.bigDiscSymbol}>{theme.symbol}</Text>
            </View>
          </Animated.View>
        </View>

        <View style={styles.expandedSheet}>
          <View style={styles.trackHeadingRow}>
            <View style={styles.flex1}>
              <Text style={styles.expandedTitle}>{song.title}</Text>
              <Text style={styles.expandedArtist}>{song.artist}</Text>
              <Text style={styles.expandedAlbum}>Album: {song.album}</Text>
            </View>
          </View>

          <View style={styles.scrubberSection}>
            <View style={styles.scrubberBar}>
              <View
                style={[
                  styles.scrubberFill,
                  { width: `${Math.round(ratio * 100)}%`, backgroundColor: theme.primary },
                ]}
              />
            </View>
            <View style={styles.timeRow}>
              <Text style={styles.timeLabel}>{formatTime(song.currentSec)}</Text>
              <Text style={styles.timeLabel}>{formatTime(song.durationSec)}</Text>
            </View>

            <View style={styles.seekChips}>
              {checkpoints.map((pt) => (
                <TouchableOpacity
                  key={pt}
                  style={styles.seekChip}
                  onPress={() => onSeekRatio(pt)}
                >
                  <Text style={styles.seekChipText}>{Math.round(pt * 100)}%</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.controlsRow}>
            <TouchableOpacity style={styles.skipBtn} onPress={onPrev} activeOpacity={0.85}>
              <Text style={styles.skipIcon}>⏮</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.bigPlayBtn, { backgroundColor: theme.primary }]}
              onPress={onTogglePlay}
              activeOpacity={0.88}
            >
              <Text style={styles.bigPlayIcon}>{isPlaying ? '❚❚' : '▶'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.skipBtn} onPress={onNext} activeOpacity={0.85}>
              <Text style={styles.skipIcon}>⏭</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default function App() {
  const [songs, setSongs] = useState(INITIAL_SONGS);
  const [currentId, setCurrentId] = useState(INITIAL_SONGS[0].id);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const [selectedMood, setSelectedMood] = useState('Tất cả');
  const [searchText, setSearchText] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [artistInput, setArtistInput] = useState('');
  const [albumInput, setAlbumInput] = useState('');
  const [formMood, setFormMood] = useState('Chill');

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSongs((prev) =>
        prev.map((s) => {
          if (s.id !== currentId) return s;
          const nextSec = s.currentSec + 1 >= s.durationSec ? 0 : s.currentSec + 1;
          return { ...s, currentSec: nextSec };
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, currentId]);

  const filteredSongs = songs.filter((song) => {
    const moodMatch =
      selectedMood === 'Tất cả'
        ? true
        : selectedMood === 'Yêu thích'
        ? song.favorite
        : song.mood === selectedMood;

    const q = searchText.trim().toLowerCase();
    const searchMatch =
      !q ||
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q) ||
      song.album.toLowerCase().includes(q);

    return moodMatch && searchMatch;
  });

  const currentSong =
    songs.find((s) => s.id === currentId) || filteredSongs[0] || songs[0] || null;

  const activeTheme =
    COLOR_THEMES[(currentSong?.themeIndex ?? 0) % COLOR_THEMES.length];

  const handlePlayOrToggle = (song) => {
    if (song.id === currentSong?.id) {
      setIsPlaying((p) => !p);
    } else {
      setCurrentId(song.id);
      setIsPlaying(true);
    }
  };

  const handleStepSong = (delta) => {
    if (songs.length === 0) return;
    const idx = songs.findIndex((s) => s.id === currentSong?.id);
    const nextIdx = (idx + delta + songs.length) % songs.length;
    setCurrentId(songs[nextIdx].id);
    setIsPlaying(true);
  };

  const handleSeekRatio = (ratio) => {
    if (!currentSong) return;
    const targetSec = Math.round(currentSong.durationSec * ratio);
    setSongs((prev) =>
      prev.map((s) => (s.id === currentSong.id ? { ...s, currentSec: targetSec } : s))
    );
  };

  const handleToggleFavorite = (id) => {
    setSongs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s))
    );
  };

  const handleAddSong = () => {
    const cleanTitle = titleInput.trim();
    if (!cleanTitle) return;

    const created = {
      id: Date.now().toString(),
      title: cleanTitle,
      artist: artistInput.trim() || 'Nghệ sĩ mới',
      album: albumInput.trim() || 'Single Collection',
      durationSec: 195,
      currentSec: 0,
      mood: formMood,
      favorite: false,
      themeIndex: songs.length % COLOR_THEMES.length,
    };

    setSongs((prev) => [created, ...prev]);
    setCurrentId(created.id);
    setIsPlaying(true);
    setTitleInput('');
    setArtistInput('');
    setAlbumInput('');
    setIsFormOpen(false);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <TopBar
        ownerName="A Chiến"
        totalSongs={songs.length}
        isFormOpen={isFormOpen}
        onToggleForm={() => setIsFormOpen((v) => !v)}
      />

      <ScrollView
        style={styles.bodyScroll}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <AddSongPanel
          visible={isFormOpen}
          title={titleInput}
          artist={artistInput}
          album={albumInput}
          mood={formMood}
          onChangeTitle={setTitleInput}
          onChangeArtist={setArtistInput}
          onChangeAlbum={setAlbumInput}
          onSelectMood={setFormMood}
          onSubmit={handleAddSong}
        />

        <FeaturedBanner
          currentSong={currentSong}
          theme={activeTheme}
          onOpenExpanded={() => setIsExpanded(true)}
        />

        <View style={styles.searchWrap}>
          <Text style={styles.searchGlyph}>⌕</Text>
          <TextInput
            style={styles.searchField}
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Tìm tên bài, nghệ sĩ, album..."
            placeholderTextColor="#94A3B8"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Text style={styles.clearBtnText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipScroll}
        >
          {MOODS.map((mood) => {
            const active = selectedMood === mood;
            return (
              <TouchableOpacity
                key={mood}
                style={[
                  styles.filterChip,
                  active && { backgroundColor: activeTheme.primary, borderColor: activeTheme.primary },
                ]}
                onPress={() => setSelectedMood(mood)}
                activeOpacity={0.85}
              >
                <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                  {mood}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.listHeader}>
          <Text style={styles.listHeading}>Khám phá & Danh sách</Text>
          <Text style={styles.listMeta}>{filteredSongs.length} bài hát</Text>
        </View>

        {filteredSongs.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Chưa có bài hát phù hợp</Text>
            <Text style={styles.emptyDesc}>
              Hãy thử chọn tâm trạng khác hoặc thêm bản nhạc mới.
            </Text>
          </View>
        ) : (
          <View style={styles.cardsStack}>
            {filteredSongs.map((song) => {
              const t = COLOR_THEMES[song.themeIndex % COLOR_THEMES.length];
              return (
                <TrackCard
                  key={song.id}
                  song={song}
                  theme={t}
                  isCurrent={song.id === currentSong?.id}
                  isPlaying={isPlaying}
                  onPlayOrToggle={handlePlayOrToggle}
                  onToggleFavorite={handleToggleFavorite}
                />
              );
            })}
          </View>
        )}
      </ScrollView>

      <MiniPlayerBar
        song={currentSong}
        theme={activeTheme}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onOpenExpanded={() => setIsExpanded(true)}
      />

      <ExpandedPlayerModal
        visible={isExpanded}
        song={currentSong}
        theme={activeTheme}
        isPlaying={isPlaying}
        onClose={() => setIsExpanded(false)}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onPrev={() => handleStepSong(-1)}
        onNext={() => handleStepSong(1)}
        onSeekRatio={handleSeekRatio}
        onToggleFavorite={handleToggleFavorite}
      />
    </SafeAreaView>
  );
}

const shadowCard = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  android: {
    elevation: 4,
  },
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAF8FF',
  },
  topBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1EBF9',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  logoSwatch: {
    width: 8,
    height: 16,
    borderRadius: 4,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E1B4B',
    marginLeft: 4,
    letterSpacing: -0.3,
  },
  subGreeting: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },
  boldDark: {
    color: '#0F172A',
    fontWeight: '700',
  },
  newBtn: {
    backgroundColor: '#F3E8FF',
    borderWidth: 1,
    borderColor: '#D8B4FE',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
  },
  newBtnActive: {
    backgroundColor: '#1E1B4B',
    borderColor: '#1E1B4B',
  },
  newBtnText: {
    color: '#6B21A8',
    fontSize: 13,
    fontWeight: '700',
  },
  newBtnTextActive: {
    color: '#FFFFFF',
  },
  bodyScroll: {
    flex: 1,
  },
  bodyContent: {
    padding: 18,
    paddingBottom: 112,
  },
  formPanel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9D5FF',
    marginBottom: 16,
    gap: 10,
    ...shadowCard,
  },
  panelTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E1B4B',
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  flex1: {
    flex: 1,
  },
  formMoodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choiceChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
  },
  choiceChipActive: {
    backgroundColor: '#7C3AED',
  },
  choiceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  choiceTextActive: {
    color: '#FFFFFF',
  },
  saveBtn: {
    backgroundColor: '#7C3AED',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  heroCard: {
    borderRadius: 22,
    padding: 16,
    borderWidth: 1.5,
    marginBottom: 16,
    ...shadowCard,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  moodPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  moodPillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  expandHint: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroBody: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroArtwork: {
    width: 66,
    height: 66,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroArtworkSymbol: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  heroTextGroup: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  heroArtist: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  heroMeta: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 6,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    marginBottom: 14,
    ...shadowCard,
  },
  searchGlyph: {
    fontSize: 18,
    color: '#7C3AED',
    marginRight: 8,
    fontWeight: '700',
  },
  searchField: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: '#0F172A',
  },
  clearBtnText: {
    color: '#64748B',
    fontSize: 14,
    paddingLeft: 8,
  },
  chipScroll: {
    gap: 8,
    paddingBottom: 16,
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 999,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  listHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  listMeta: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  cardsStack: {
    gap: 10,
  },
  trackItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    ...shadowCard,
  },
  trackThumb: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trackThumbText: {
    fontSize: 17,
    fontWeight: '800',
  },
  trackInfo: {
    flex: 1,
    paddingRight: 8,
  },
  trackName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  trackSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },
  likeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeText: {
    fontSize: 18,
    color: '#94A3B8',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyDesc: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  miniDock: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#1E1B4B',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.14,
        shadowRadius: 20,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  miniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  miniCover: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniCoverText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
  },
  miniMeta: {
    flex: 1,
  },
  miniTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  miniArtist: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 1,
  },
  miniPlayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniPlayIcon: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  miniProgressBg: {
    height: 4,
    backgroundColor: '#F1F5F9',
    width: '100%',
  },
  miniProgressFill: {
    height: '100%',
  },
  expandedContainer: {
    flex: 1,
  },
  expandedTop: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collapseBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  collapseText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  badgeLight: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
  },
  badgeLightText: {
    fontSize: 12,
    fontWeight: '800',
  },
  artworkStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  bigDisc: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadowCard,
  },
  discInnerRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigDiscSymbol: {
    fontSize: 42,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  expandedSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 22,
    paddingBottom: 28,
    ...shadowCard,
  },
  trackHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  expandedTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  expandedArtist: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
    marginTop: 4,
  },
  expandedAlbum: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  scrubberSection: {
    marginBottom: 22,
  },
  scrubberBar: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  scrubberFill: {
    height: '100%',
    borderRadius: 999,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  timeLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  seekChips: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 8,
  },
  seekChip: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  seekChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
  },
  skipBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipIcon: {
    fontSize: 18,
    color: '#0F172A',
  },
  bigPlayBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadowCard,
  },
  bigPlayIcon: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
