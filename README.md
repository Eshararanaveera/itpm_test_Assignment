# Singlish to English Translator - Automated Testing Suite

## Project Overview
This project contains automated test suites for the Swift Translator (Singlish to English translator) web application. The tests are built using **Playwright**, a modern end-to-end testing framework that supports multiple browsers.

**Project ID:** IT23406308  
**Website Under Test:** https://www.swifttranslator.com/

## Test Structure

### 1. Positive Functional Tests (18 test cases)
Located in `tests/Pos_Fun_*.spec.js`

These tests validate the translator's ability to correctly handle valid Singlish inputs:
- **Pos_Fun_0101**: Morning greeting
- **Pos_Fun_0002**: Request for assistance
- **Pos_Fun_0003**: Asking for book help
- **Pos_Fun_0004**: Compound sentences
- **Pos_Fun_0005**: Complex conditional statements
- **Pos_Fun_0006**: Question about food
- **Pos_Fun_0007**: Command to hurry
- **Pos_Fun_0008**: Positive statements
- **Pos_Fun_0009**: Negative ability statements
- **Pos_Fun_0010**: Polite requests
- **Pos_Fun_0011**: Common expressions
- **Pos_Fun_0012**: Repeated words
- **Pos_Fun_0013**: Past tense
- **Pos_Fun_0014**: Present tense
- **Pos_Fun_0015**: Future tense
- **Pos_Fun_0016**: Mixed language (Singlish + English)
- **Pos_Fun_0017**: Place names
- **Pos_Fun_0018**: Technical abbreviations

### 2. Negative Functional Tests (7 test cases)
Located in `tests/Neg_Fun_*.spec.js`

These tests validate the translator's handling of edge cases and invalid inputs:
- **Neg_Fun_0001**: Internet slang ("lol")
- **Neg_Fun_0002**: Short form abbreviations ("brb")
- **Neg_Fun_0003**: Text speak ("du")
- **Neg_Fun_0004**: Misspelled words
- **Neg_Fun_0005**: Mixed case typing
- **Neg_Fun_0006**: Unknown abbreviations
- **Neg_Fun_0007**: Excessive punctuation

### 3. UI Tests
Located in `tests/ui_test.js`

Validates the user interface components and functionality:
- Page title and heading verification
- Clear button visibility and functionality
- Real-time user status updates

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager

## Installation

1. Clone or extract the project:
```bash
cd itpm-assignment-1
```

2. Install dependencies:
```bash
npm install
```

This will install:
- `@playwright/test` - Testing framework
- Other required dependencies from `package.json`

## Running Tests

### Run all tests:
```bash
npx playwright test
```

