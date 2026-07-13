import {useState, useEffect} from "react";
import Confetti from "react-confetti"

export default function Content() {
    const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const [word,setWord]=useState("MINA");
    const [guess,setGuess]=useState([]);
    const [show,setShow]=useState(false);
    const [timeLeft, setTimeLeft] = useState(120);
    const classtrue="yes"
    const classfalse="no"
    const wrongtry=guess.filter(letter=>!word.includes(letter)).length;
    let islose=wrongtry>7||timeLeft===0;
    const iswin = word.split('').every(letter => guess.includes(letter));
    const play = wrongtry > 0 && !iswin && !islose;
    const disableme= iswin||islose;
    const isover=iswin||islose;


    useEffect(() => {
    if (iswin || islose) return;
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
    }, [timeLeft, iswin, islose]);




    async function getWord() {
        try {
            const response = await fetch(
                "https://random-word-api.herokuapp.com/word?length=5"
            );

            const data = await response.json();

            setWord(data[0].toUpperCase());
        } catch (error) {
            console.error("Failed to fetch word:", error);
            setWord("MINA"); // fallback word
        }
    }
    useEffect(() => {
        const loadWord = async () => {
        await getWord();
        };

    loadWord();
    }, []);



    const keyboard=alphabet.split('').map((letter)=>{
        if(guess.includes(letter)&& word.includes(letter)){
            return <button disabled={disableme} key={letter} className={classtrue} onClick={()=>guessedWord(letter)}>{letter}</button>}

        else if (guess.includes(letter)&& !word.includes(letter)){
             return <button key={letter} disabled={disableme} className={classfalse} onClick={()=>guessedWord(letter)}>{letter}</button>
        }
        else{
            return <button key={letter} disabled={disableme} onClick={()=>guessedWord(letter)}>{letter}</button>
        }
    })


    const current=word.split('').map((letter)=>{
        if (guess.includes(letter)){
            return (
            <span>{letter}</span>
        )}
        if (show){
            return (
            <span>{letter}</span>
            )
        }
        else{
            return (
                <span></span>
            )
        }
    })



    function guessedWord(letter){
        if(isover){
            return;
        }
        setGuess((prevGuess)=>prevGuess.includes(letter)?prevGuess:[...prevGuess,letter])
    }

    async function startover(){
        setGuess([])
        setTimeLeft(120)
        setShow(false)
        await getWord()

    }





    return (
        <main>
            <header className="header">
                <p className="timer">Time Left: {timeLeft}s</p>
                <h1>Guess the Word</h1>
                <p>Try to predict the hidden word before you run out of 8 guesses!</p>
            </header>
            <section className="result">
                {play && (
                    <p className="farewell">Oops! You made {wrongtry} mistakes.</p>
                )}
                {islose&&<p className="lose">You lose the game</p>}
                {iswin&&
                    <>
                        <Confetti recycle={false} numberOfPieces={2000}/>
                        <p className="win">You win the game</p>
                    </>

                }
            </section>
            <section className="word">
                {current}
            </section>
            <section className="keys">
                {keyboard}
            </section>
            <section className="end">
                {(iswin||islose) &&<button className="endbutton" onClick={()=>startover()}>Start New Game</button>}
                {islose&&<button className="displaybutton" onClick={()=>setShow(!show)}>Display👁️</button>}
            </section>
        </main>
    )
}

