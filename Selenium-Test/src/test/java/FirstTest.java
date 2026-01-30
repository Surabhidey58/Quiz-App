import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.List;

public class FirstTest {

    public static void main(String[] args) throws InterruptedException {

        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        
        driver.get("file:///C:/Users/surab/OneDrive/Desktop/frugalTesting/index.html");
        driver.manage().window().maximize();

        System.out.println("URL: " + driver.getCurrentUrl());
        System.out.println("Title: " + driver.getTitle());

        // 2. Start Quiz (click first quiz card)
        WebElement quizCard = wait.until(
                ExpectedConditions.elementToBeClickable(By.className("card"))
        );
        quizCard.click();

        // 3. Select Difficulty
        WebElement easyBtn = wait.until(
                ExpectedConditions.elementToBeClickable(By.className("easy"))
        );
        easyBtn.click();

        // Click Start Quiz
        WebElement startBtn = driver.findElement(By.id("start-btn"));
        startBtn.click();

        // 4. Question Navigation & Answer Selection
        int totalQuestions = 3; // you have 3 per difficulty

        for (int i = 0; i < totalQuestions; i++) {
            WebElement question = wait.until(
                    ExpectedConditions.visibilityOfElementLocated(By.id("question"))
            );
            System.out.println("Question " + (i + 1) + ": " + question.getText());

            List<WebElement> options =
                    driver.findElements(By.cssSelector(".options-container button"));

            // Example: select 3rd option if exists
            if (options.size() >= 3) {
                options.get(2).click();
            } else {
                options.get(0).click();
            }

            Thread.sleep(800);
        }

        // 5. Submit Quiz
        WebElement submitBtn = wait.until(
                ExpectedConditions.elementToBeClickable(By.id("submit-btn"))
        );
        submitBtn.click();

        // 6. Verify Score Calculation
        WebElement finalScore = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.id("final-score"))
        );
        WebElement breakdown = driver.findElement(By.id("breakdown"));

        System.out.println("Final Score: " + finalScore.getText());
        System.out.println("Breakdown: " + breakdown.getText());

        Thread.sleep(2000);
        driver.quit();
    }
}
