import { useEffect, useState } from "react"
import { shuffle, getCardsOnMount, shuffleCardsOnGameEnd } from "./Helper"

export function Counter({ score, highScore, setHighScore }) {
    if (score > highScore) {
        setHighScore(score)
    }
    
    return (
        <>
            <p>Current Score: {score}</p>
            <p>High Score: {highScore}</p>
        </>
    )
}

export function Deck({ score, highScore, setScore, setHighScore }) {
    let [cards, setCards] = useState([])
    let [clickedCardsCode, setClickedCardsCode] = useState([]) 
    let [gameEnd, setGameEnd] = useState(false)

    // runs upon mount
    useEffect(() => {
        getCardsOnMount(setCards)
        return (
            <LoadingLogo/>
        )
    }, [])

    // on game end
    if (gameEnd) {
        shuffleCardsOnGameEnd(setCards, cards)
        return (
            <LoadingLogo/>
        )
    }

    return (
        <>
            {cards.map((card) => {
                return Card({ img={card.img},
                              code={card.code},
                              clickedCardsCode={clickedCardsCode},
                              setClickedCardsCode={setClickedCardsCode},
                              score={score},
                              setScore={setScore},
                              setGameEnd={setGameEnd},
                              cards={cards},
                              setCards={setCards} })
            })}
        </>
    )

}

function Card({ img, code, clickedCardsCode, setClickedCardsCode, score, setScore, setGameEnd, cards, setCards }) {
    function handleClick() {
        if (clickedCardsCode.includes(code)) {
            setScore(0)
            setGameEnd(true)
        } else {
            setScore(score + 1)
            setClickedCardsCode([...clickedCardsCode, code])
            shuffle(cards)
            setCards([...cards])
        }
    }

    return (
        <div className="card" onClick={handleClick}>
            <img src={img} />
        </div>
    )
}

function LoadingLogo() {
    return (
        <div className="loading-logo">
            <img src="https://tenor.com/bGbK0.gif" alt="loading" />
        </div>
    )
}

