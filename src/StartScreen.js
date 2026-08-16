function StartScreen({numQuestions}) {
    return (
        <div className="start">
            <h2>Welcomne to the React Quiz!</h2>
            <h3> {numQuestions} questions to test your react mastery</h3>
            <button className="btn btn ui"> Let's start</button>
        </div>
    )
}

export default StartScreen
