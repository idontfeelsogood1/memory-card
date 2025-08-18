import { useState } from 'react'
import { Counter, Deck } from './components/Main-components'


function App() {
  let [score, setScore] = useState(0)
  let [highScore, setHighScore] = useState(0)

  return (
    <>
      <header>
          <h1>Memory Card Game</h1>
          <p>Click on the cards to earn points, but don't click the same card twice!</p>
      </header>
      <section>
          <Counter score={score} highScore={highScore} setHighScore={setHighScore} />
      </section>
      <main>
          <Deck score={score} setScore={setScore} />
      </main>
    </> 
  )
}

export default App

// [score, setScore] = useState(0)
// [highScore, setHighScore] = useState(0)

// counter component { score, highScore, setHighScore}
  // if score > highscore
    // setHighScore(score)


// deck component { score, highScore, setScore, setHighScore }
  // [cards, setCards] = useState([])
  // [clickedCardsCode, setClickedCardsCode] = useState([]) 
  // [gameEnd, setGameEnd] = useState(false)

  // on first module mount and game end
    // show loading logo
    // fetch api for cards object

  // on gameEnd
    // show loading logo
    // shuffle cards 


// card component { img, code, clickedCardsCode, setClickedCardsCode, score, setScore, setGameEnd}
  // return a card div
  // onclick 
    // if code in clickedCardsCode
      // setScore(0)
      // setGameEnd(true)
    // else
      // setScore(score + 1)
      // setClickedCardsCode

// function to fetch api and returns a cards object
// function to choose random cards (math.random)