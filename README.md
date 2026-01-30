# Quiz Application with Selenium Automation

## 📌 Project Overview
This project is a dynamic **Quiz Application** developed using **HTML, CSS, and JavaScript**, along with **automation testing** implemented using **Selenium WebDriver with Java**.

The application allows users to select a difficulty level, answer timed questions, submit the quiz, and view a detailed result analysis.  
Selenium automation simulates real user interactions and validates the application behavior end-to-end.

---

## 🖥 Quiz Application

### Technologies Used
- HTML
- CSS
- JavaScript

### Features
- Difficulty selection (Easy, Medium, Hard)
- One question displayed at a time
- Countdown timer for each question
- Manual Submit Quiz button
- Result analysis including:
  - Total score
  - Correct & incorrect answers
  - Percentage breakdown
  - Average time spent per question

### Application Location
quiz-app/

---

## 🤖 Automation Testing

### Tools & Technologies
- Selenium WebDriver
- Java
- Maven
- IntelliJ IDEA
- Google Chrome (Automated browser)

### Automated Test Scenarios
The Selenium test script automates the following scenarios:

1. Verify landing page load
   - Opens the quiz URL
   - Prints page URL and title
2. Start quiz
   - Clicks quiz card
   - Selects difficulty level
   - Clicks Start Quiz
3. Question navigation & answer selection
   - Verifies question text
   - Selects answer options for each question
4. Submit quiz
   - Clicks Submit Quiz button
5. Result validation
   - Verifies final score
   - Verifies correct & incorrect answers
   - Verifies percentage breakdown

### Automation Code Location

---

## 🤖 Automation Testing

### Tools & Technologies
- Selenium WebDriver
- Java
- Maven
- IntelliJ IDEA
- Google Chrome (Automated browser)

### Automated Test Scenarios
The Selenium test script automates the following scenarios:

1. Verify landing page load
   - Opens the quiz URL
   - Prints page URL and title
2. Start quiz
   - Clicks quiz card
   - Selects difficulty level
   - Clicks Start Quiz
3. Question navigation & answer selection
   - Verifies question text
   - Selects answer options for each question
4. Submit quiz
   - Clicks Submit Quiz button
5. Result validation
   - Verifies final score
   - Verifies correct & incorrect answers
   - Verifies percentage breakdown

### Automation Code Location
selenium-tests/

---

## ▶️ How to Run the Automation Test

### Prerequisites
- Java JDK installed
- Google Chrome installed
- IntelliJ IDEA
- Maven configured

### Steps
1. Open `selenium-tests` folder in IntelliJ IDEA
2. Ensure Selenium dependencies are downloaded via Maven
3. Run the file: QuizAutomationTest.java
4. The browser will open automatically and execute the test flow

---

## 📽 Test Evidence
- Screen recording of automation execution
- Screenshots of:
  - Landing page
  - Quiz questions
  - Result page
- Console logs showing test output

(Provided separately as per submission guidelines)

---

## ✅ Conclusion
This project demonstrates the complete lifecycle of:
- Frontend application development
- JavaScript-based quiz logic
- Selenium WebDriver automation
- Automated validation of UI functionality and results

The automation script successfully validates all required test scenarios as specified in the assignment.

---


