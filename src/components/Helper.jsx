export function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {

    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}

export async function getCardsOnMount(setCards) {
  const response1 = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');
  const object1 = await response1.json();

  const response2 = await fetch(`https://deckofcardsapi.com/api/deck/${object1.deck_id}/draw/?count=52`);
  const object2 = await response2.json();

  setCards([...object2.cards]);
}

export async function onGameEnd(setCards, cards, setGameEnd, setClickedCardsCode) {
    shuffle(cards)
    setTimeout(() => {
        setClickedCardsCode([])
        setCards([...cards])
        setGameEnd(false)
    }, 3000)
}