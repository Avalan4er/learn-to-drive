Feature: Storage

  Scenario: An exported file restores progress
    Given a fresh app
    When I start the session
    And I answer all 6 questions correctly
    And I press "Готово"
    And I open "Настройки"
    And I export the progress
    And I clear the progress with two confirmations
    And I open "Сегодня"
    Then I see the text "Серия 0 дней"
    When I open "Настройки"
    And I import the exported file
    Then I see the text "Прогресс загружен"
    When I open "Сегодня"
    Then I see the text "Серия 1 день"
