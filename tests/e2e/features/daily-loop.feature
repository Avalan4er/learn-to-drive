Feature: Daily loop

  Scenario: A finished day starts the streak
    Given a fresh app
    When I start the session
    And I answer all 6 questions correctly
    And I press "Готово"
    Then I see the text "Серия 1 день"

  Scenario: Yesterday's answers come back today
    Given a fresh app with a frozen clock
    When I start the session
    And I answer all 6 questions correctly
    And I press "Готово"
    And a day passes
    And I reload the app
    Then I see the text "Сегодня: 6 повторений"
    And I see the button "Продолжить"
