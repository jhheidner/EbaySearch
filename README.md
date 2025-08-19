# eBay Search Test Automation

This project contains automated tests for eBay's search functionality using Playwright framework with Page Object Model (POM) design pattern.

## 🚀 Features

- **Page Object Model (POM)**: Well-structured page objects for maintainable tests
- **TypeScript Support**: Full TypeScript implementation for better type safety
- **Cross-browser Testing**: Support for Chrome, Firefox, and Safari
- **Comprehensive Test Coverage**: Tests for basic search, advanced filters, sorting, and pagination
- **Test Utilities**: Helper functions and test data management
- **Screenshot & Video Capture**: Automatic capture on test failures
- **HTML Reports**: Detailed test execution reports

## 📁 Project Structure

```
EbaySearch/
├── pages/                    # Page Object Model classes
│   ├── BasePage.ts          # Base page with common functionality
│   ├── HomePage.ts          # eBay home page object
│   └── SearchResultsPage.ts # Search results page object
├── tests/                   # Test files
│   ├── ebay-search.spec.ts  # Basic search functionality tests
│   └── ebay-advanced-search.spec.ts # Advanced search tests
├── utils/                   # Test utilities and helpers
│   ├── TestData.ts          # Test data and constants
│   └── TestHelpers.ts       # Helper functions
├── screenshots/             # Screenshots (created during test runs)
├── playwright-report/       # HTML test reports (created after test runs)
├── package.json             # Project dependencies and scripts
├── playwright.config.ts     # Playwright configuration
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd EbaySearch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npm run install-browsers
   ```

## 🧪 Running Tests

### Basic Test Execution

```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests with UI mode (interactive)
npm run test:ui

# Run tests in debug mode
npm run test:debug
```

### Running Specific Tests

```bash
# Run specific test file
npx playwright test tests/ebay-search.spec.ts

# Run tests matching a pattern
npx playwright test --grep "basic search"

# Run tests in specific browser
npx playwright test --project=chromium
```

### Test Reports

```bash
# Generate and view HTML report
npm run report
```

## 📋 Test Scenarios

### Basic Search Tests
- ✅ Home page loads with search functionality
- ✅ Basic search returns results
- ✅ Search with category filter
- ✅ Handling search with no results
- ✅ Search result navigation

### Advanced Search Tests
- ✅ Multiple filter combinations
- ✅ Different sorting options
- ✅ Price range filtering
- ✅ Special character handling
- ✅ Pagination functionality
- ✅ Search result details verification

## 🏗️ Page Object Model Structure

### BasePage
- Common functionality for all pages
- Navigation methods
- Element interaction helpers
- Screenshot capabilities

### HomePage
- Search input and button interactions
- Category selection
- Navigation to other pages
- Form validation

### SearchResultsPage
- Search results verification
- Filtering and sorting
- Pagination handling
- Result item interactions

## 🛠️ Configuration

### Playwright Configuration (`playwright.config.ts`)
- Base URL: `https://www.ebay.com`
- Multiple browser support (Chrome, Firefox, Safari)
- Screenshot and video capture on failure
- HTML reporting
- Retry logic for flaky tests

### Test Data (`utils/TestData.ts`)
- Predefined search terms by category
- Price ranges for filtering
- Sort options
- Test scenarios

## 🔧 Customization

### Adding New Tests

1. Create a new test file in the `tests/` directory
2. Import required page objects and utilities
3. Use the existing page objects for interactions
4. Follow the established naming conventions

### Modifying Page Objects

1. Update locators in the respective page object files
2. Add new methods for additional functionality
3. Ensure backward compatibility with existing tests

### Adding New Test Data

1. Update `utils/TestData.ts` with new test scenarios
2. Use the `TestHelpers` class for common operations
3. Maintain consistency with existing test patterns

## 📊 Test Reports

After running tests, you can view detailed reports:

1. **HTML Report**: `npm run report`
2. **Screenshots**: Located in `screenshots/` directory
3. **Videos**: Located in `test-results/` directory (for failed tests)

## 🐛 Troubleshooting

### Common Issues

1. **Element not found errors**
   - eBay's UI may change, update locators in page objects
   - Check if elements are in iframes or shadow DOM

2. **Test timeouts**
   - Increase timeout values in `playwright.config.ts`
   - Add explicit waits for dynamic content

3. **Browser compatibility**
   - Test on different browsers to identify issues
   - Use browser-specific selectors if needed

### Debug Mode

```bash
# Run tests in debug mode
npm run test:debug

# Run specific test in debug mode
npx playwright test --debug tests/ebay-search.spec.ts
```

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Add appropriate comments and documentation
3. Ensure all tests pass before submitting changes
4. Update this README if adding new features

## 📝 Notes

- Tests are designed to be robust and handle dynamic content
- Some tests may fail due to eBay's dynamic UI changes
- Regular maintenance of locators may be required
- Consider rate limiting to avoid being blocked by eBay

## 📄 License

This project is for educational and testing purposes only. Please respect eBay's terms of service when running tests.
