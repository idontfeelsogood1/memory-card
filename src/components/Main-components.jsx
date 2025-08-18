import { useEffect, useState } from "react"
import { shuffle, getCardsOnMount, onGameEnd } from "./Helper"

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

export function Deck({ score, setScore }) {
    let [cards, setCards] = useState([])
    let [clickedCardsCode, setClickedCardsCode] = useState([]) 
    let [gameEnd, setGameEnd] = useState(false)

    // runs upon mount
    useEffect(() => {
        getCardsOnMount(setCards)
    }, [])
    if (cards.length === 0) {
        return <LoadingLogo/>
    }

    // on game end
    if (gameEnd) {
        onGameEnd(setCards, cards, setGameEnd, setClickedCardsCode)
        return (
            <LoadingLogo/>
        )
    }

    // limit available cards to 10
    let randomCards = cards.slice(0, 10)
    return (
        <>
            {randomCards.map((card) => {
                return <Card img={card.image}
                             code={card.code}
                             clickedCardsCode={clickedCardsCode}
                             setClickedCardsCode={setClickedCardsCode}
                             score={score}
                             setScore={setScore}
                             setGameEnd={setGameEnd}
                             cards={cards}
                             setCards={setCards} />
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
            <h1>Loading Cards...</h1>
        </div>
    )
}

