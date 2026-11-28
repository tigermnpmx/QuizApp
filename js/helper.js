const formatData = questionData => {
    const results =questionData.map((item) => {
        const questionObject = {question: item.question};
        const answers = [...item.incorrect_answers];
        const correctAnswersIndex = Math.floor(Math.random() * 4);
        answers.splice(correctAnswersIndex, 0, item.correct_answer);
        questionObject.answers = answers;
        questionObject.correctAnswersIndex = correctAnswersIndex;
        return questionObject;
    })
    return results;
};

export default formatData;