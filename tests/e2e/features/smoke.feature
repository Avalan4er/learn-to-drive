Feature: App shell

  Scenario: The app opens on Today
    Given I am on the app
    Then I see the heading "Сегодня"

  Scenario: The app loads without console errors
    Given I am on the app
    Then I see the heading "Сегодня"
    And the app loads without console errors
