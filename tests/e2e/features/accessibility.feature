Feature: Accessibility

  Scenario: Every screen passes the automated accessibility audit
    Given the app is served at a phone viewport
    Then every screen passes the axe audit

  Scenario: A question is playable with the keyboard alone
    Given the app is served at a phone viewport
    When I activate the start button with the keyboard
    Then the first answer option is focused
    And Enter answers the question and announces the verdict
