export class TestData {
    // Common search terms for testing
    static readonly SEARCH_TERMS = {
        ELECTRONICS: ['laptop', 'smartphone', 'headphones', 'tablet', 'camera'],
        CLOTHING: ['shoes', 'jacket', 'dress', 'jeans', 't-shirt'],
        BOOKS: ['fiction', 'cookbook', 'textbook', 'novel', 'magazine'],
        HOME: ['furniture', 'kitchen', 'garden', 'decor', 'lighting'],
        SPORTS: ['basketball', 'soccer', 'tennis', 'golf', 'fitness']
    };

    // Categories for testing
    static readonly CATEGORIES = [
        'All Categories',
        'Electronics',
        'Fashion',
        'Home & Garden',
        'Sporting Goods',
        'Books & Magazines',
        'Toys & Hobbies',
        'Health & Beauty',
        'Automotive',
        'Collectibles & Art'
    ];

    // Price ranges for filtering
    static readonly PRICE_RANGES = [
        { min: '0', max: '25' },
        { min: '25', max: '100' },
        { min: '100', max: '500' },
        { min: '500', max: '1000' },
        { min: '1000', max: '' }
    ];

    // Sort options
    static readonly SORT_OPTIONS = [
        'Best Match',
        'Price + Shipping: lowest first',
        'Price + Shipping: highest first',
        'Time: ending soonest',
        'Time: newly listed',
        'Distance: nearest first'
    ];

    // Condition options
    static readonly CONDITIONS = [
        'New',
        'Used',
        'Not Specified'
    ];

    // Test scenarios
    static readonly TEST_SCENARIOS = {
        BASIC_SEARCH: {
            term: 'laptop',
            expectedResults: true
        },
        CATEGORY_SEARCH: {
            term: 'phone',
            category: 'Cell Phones & Accessories',
            expectedResults: true
        },
        NO_RESULTS: {
            term: 'xyz123nonexistentitem',
            expectedResults: false
        },
        SPECIAL_CHARACTERS: {
            term: 'iPhone 14 Pro Max',
            expectedResults: true
        },
        LONG_SEARCH: {
            term: 'very long search term that exceeds normal length and should still work properly for testing purposes',
            expectedResults: true
        }
    };

    // Get random search term from a category
    static getRandomSearchTerm(category: keyof typeof TestData.SEARCH_TERMS): string {
        const terms = TestData.SEARCH_TERMS[category];
        const randomIndex = Math.floor(Math.random() * terms.length);
        return terms[randomIndex];
    }

    // Get random category
    static getRandomCategory(): string {
        const randomIndex = Math.floor(Math.random() * TestData.CATEGORIES.length);
        return TestData.CATEGORIES[randomIndex];
    }

    // Get random price range
    static getRandomPriceRange(): { min: string; max: string } {
        const randomIndex = Math.floor(Math.random() * TestData.PRICE_RANGES.length);
        return TestData.PRICE_RANGES[randomIndex];
    }

    // Get random sort option
    static getRandomSortOption(): string {
        const randomIndex = Math.floor(Math.random() * TestData.SORT_OPTIONS.length);
        return TestData.SORT_OPTIONS[randomIndex];
    }
}
