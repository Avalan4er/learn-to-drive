Feature: Offline

  Scenario: The app reloads without network
    Given the app is ready offline
    When I go offline and reload
    Then I see the heading "Сегодня"
