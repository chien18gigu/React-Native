import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { DECKS } from './data/decksData';
import DeckCard from './components/DeckCard';
import ProgressBar from './components/ProgressBar';
import Flashcard from './components/Flashcard';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [studyCards, setStudyCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [ratings, setRatings] = useState({}); // { [cardId]: 'known' | 'review' }
  const [isFinished, setIsFinished] = useState(false);

  const startDeck = (deck, customCards = null) => {
    setSelectedDeck(deck);
    setStudyCards(customCards || deck.cards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRatings({});
    setIsFinished(false);
  };

  const currentCard = studyCards[currentIndex];

  const handleRate = (status) => {
    if (!currentCard) return;
    const nextRatings = { ...ratings, [currentCard.id]: status };
    setRatings(nextRatings);
    setIsFlipped(false);

    if (currentIndex + 1 < studyCards.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < studyCards.length) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const { knownCount, reviewCount, reviewCards } = useMemo(() => {
    let known = 0;
    let review = 0;
    const listReview = [];
    for (const card of studyCards) {
      const r = ratings[card.id];
      if (r === 'known') known += 1;
      if (r === 'review') {
        review += 1;
        listReview.push(card);
      }
    }
    return { knownCount: known, reviewCount: review, reviewCards: listReview };
  }, [studyCards, ratings]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {!selectedDeck ? (
          <View>
            <Text style={styles.headerTitle}>FlashCardApp</Text>
            <Text style={styles.headerSub}>Chọn bộ từ vựng để bắt đầu học</Text>
            {DECKS.map((deck) => (
              <DeckCard
                key={deck.id}
                deck={deck}
                onSelect={(d) => startDeck(d)}
              />
            ))}
          </View>
        ) : (
          <View>
            <View style={styles.topBar}>
              <TouchableOpacity onPress={() => setSelectedDeck(null)}>
                <Text style={styles.backLink}>← Bộ từ vựng</Text>
              </TouchableOpacity>
              <Text style={styles.deckTitle} numberOfLines={1}>
                {selectedDeck.title}
              </Text>
            </View>

            <ProgressBar
              current={isFinished ? studyCards.length : currentIndex + 1}
              total={studyCards.length}
              color={selectedDeck.color}
            />

            {isFinished ? (
              <ResultSummary
                deckTitle={selectedDeck.title}
                total={studyCards.length}
                knownCount={knownCount}
                reviewCount={reviewCount}
                onRestart={() => startDeck(selectedDeck)}
                onReviewOnly={() => startDeck(selectedDeck, reviewCards)}
                onBackToDecks={() => setSelectedDeck(null)}
              />
            ) : (
              <>
                <Flashcard
                  card={currentCard}
                  isFlipped={isFlipped}
                  onFlip={() => setIsFlipped((prev) => !prev)}
                  status={ratings[currentCard.id]}
                />
                <StudyControls
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onMarkKnown={() => handleRate('known')}
                  onMarkReview={() => handleRate('review')}
                  canPrev={currentIndex > 0}
                  canNext={currentIndex + 1 < studyCards.length}
                />
              </>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
  container: { padding: 16, paddingBottom: 32 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#0f172a' },
  headerSub: { fontSize: 14, color: '#64748b', marginTop: 4, marginBottom: 16 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backLink: { fontSize: 14, fontWeight: '700', color: '#2563eb' },
  deckTitle: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
});
