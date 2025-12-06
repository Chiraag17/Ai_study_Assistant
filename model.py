def summarize_text(text):
    if len(text) < 500:
        return text

    return text[:500] + "... (summary)"

def answer_question(question, text):
    if question.lower() in text.lower():
        return "Your answer is found inside the uploaded notes."

    return "I could not find the answer in the notes, but I will improve soon!"
