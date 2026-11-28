Feature: First lesson

  Scenario: A first session completes and persists
    Given a fresh app
    Then I see the button "Начать урок"
    When I start the session
    Then I see the heading "Занятие"
    When I answer all 6 questions correctly
    Then I see the heading "Итоги"
    And I see the text "Верно 6 · Неверно 0"
    And I see the button "Готово"
    When I press "Готово"
    Then I see the heading "Сегодня"
    And I see the text "Новый урок: Кто проезжает первым"
    And I see the text "XP 11"
    When I reload the app
    Then I see the text "Новый урок: Кто проезжает первым"
    And I see the text "XP 11"

  Scenario: A wrong answer comes back later in the same session
    Given a fresh app
    When I start the session
    And I answer wrongly, then continue three questions
    Then I see the text "Какой знак означает «Въезд запрещён»?"
