// Central Bug Registry & Difficulty Engine for NovaCart QA Sandbox

window.BUG_CATALOG = {
  easy: [
    {
      id: 'easy-broken-img',
      level: 'easy',
      title: 'Broken Product Image on AeroBuds Pro',
      category: 'UI / Media',
      severity: 'Medium',
      hint: 'Scan all product cards in the catalog. Does every product show a clean illustration?',
      expected: 'AeroBuds Pro card should display a valid product image/illustration.',
      actual: 'The <img> points to missing-aerobuds.png and renders a broken image icon.',
      qaLesson: 'Always check for 404 assets, broken <img> tags, and missing fallback graphics during visual smoke testing.'
    },
    {
      id: 'easy-cta-typo',
      level: 'easy',
      title: 'Typo in Hero Primary CTA Button',
      category: 'UI / Copy',
      severity: 'Low',
      hint: 'Read the main call-to-action button in the hero banner carefully.',
      expected: 'Button should read "Shop Flash Deals".',
      actual: 'Button reads "Shop Flsah Deals".',
      qaLesson: 'Proofreading headlines, buttons, and microcopy prevents embarrassing production typos.'
    },
    {
      id: 'easy-tax-math',
      level: 'easy',
      title: 'Incorrect Tax Calculation in Cart',
      category: 'Cart / Math',
      severity: 'Critical',
      hint: 'Add any item to the cart and calculate 8% of the subtotal yourself. Compare with Estimated Tax (8%).',
      expected: 'Estimated Tax (8%) should equal subtotal * 0.08.',
      actual: 'Cart charges 50% of the subtotal (subtotal * 0.50) while still labeling it "Estimated Tax (8%)".',
      qaLesson: 'Never trust financial totals at face value—always verify subtotal, discount, tax, and grand total math manually.'
    },
    {
      id: 'easy-empty-checkout',
      level: 'easy',
      title: 'Checkout Accepts Completely Empty Form',
      category: 'Validation',
      severity: 'Critical',
      hint: 'Add an item to your cart, open Checkout, leave every field blank, and click "Place Order".',
      expected: 'Required fields (Name, Email, Address, City, ZIP, Card) should block submission with validation errors.',
      actual: 'Order is placed immediately with empty customer details.',
      qaLesson: 'Negative testing—submitting empty or missing required fields—is one of the highest-value checks in form QA.'
    },
    {
      id: 'easy-invalid-email',
      level: 'easy',
      title: 'Newsletter Accepts Invalid Email Format',
      category: 'Validation',
      severity: 'Medium',
      hint: 'Scroll to the footer and try subscribing with "not-an-email" or "123".',
      expected: 'Invalid email strings should show a validation error and not subscribe.',
      actual: 'Any non-empty string is accepted and shows "Subscribed!".',
      qaLesson: 'Test email inputs with missing @, missing domain, spaces, and empty values.'
    },
    {
      id: 'easy-mobile-overflow',
      level: 'easy',
      title: 'Promo Badge Causes Horizontal Overflow on Mobile',
      category: 'Responsive / Layout',
      severity: 'Medium',
      hint: 'Resize your browser window (or DevTools device toolbar) to ~375px wide and check the hero promo pill.',
      expected: 'The hero promo banner should wrap cleanly inside the 375px viewport with zero horizontal scroll.',
      actual: 'A fixed 560px width + nowrap forces horizontal page overflow on mobile screens.',
      qaLesson: 'Always test responsive breakpoints (375px, 768px, 1024px) for horizontal overflow and clipped text.'
    },
    {
      id: 'easy-dead-link',
      level: 'easy',
      title: 'Dead "Returns & Warranty" Footer Link',
      category: 'Navigation',
      severity: 'Low',
      hint: 'Click all three links under Support in the footer.',
      expected: 'Clicking "Returns & Warranty" should open the returns policy modal just like Shipping Info and Contact Us.',
      actual: 'Clicking "Returns & Warranty" does nothing at all.',
      qaLesson: 'Click every link and button in headers/footers to catch dead handlers or broken anchors.'
    },
    {
      id: 'easy-password-visible',
      level: 'easy',
      title: 'Sign-In Password Input Shown in Plain Text',
      category: 'Security / UI',
      severity: 'High',
      hint: 'Click "Sign In" in the top right and start typing a password.',
      expected: 'Password field should mask characters (type="password").',
      actual: 'Password field uses type="text", exposing the password on screen.',
      qaLesson: 'Verify sensitive fields (passwords, PINs, CVV) are masked and never logged or exposed in plain text.'
    }
  ],

  medium: [
    {
      id: 'med-price-sort',
      level: 'medium',
      title: 'Price Sort Orders Alphabetically Instead of Numerically',
      category: 'Search / Filter',
      severity: 'High',
      hint: 'Set Sort to "Price: Low to High" and look closely at the order of $19.99 vs $129.00 vs $49.00.',
      expected: 'Products should sort numerically: $19.99, $49.00, $79.99, $129.00...',
      actual: 'Prices are compared as strings, placing $129.00 before $24.99 and $49.00.',
      qaLesson: 'Check sorting with multi-digit numbers (e.g., 19 vs 129) to catch lexicographical string-sort bugs.'
    },
    {
      id: 'med-negative-qty',
      level: 'medium',
      title: 'Cart Allows Zero & Negative Item Quantities',
      category: 'Cart / Boundary',
      severity: 'Critical',
      hint: 'In the Cart drawer, click "-" when quantity is 1, or type "-5" into the quantity box.',
      expected: 'Quantity should never go below 1 (clicking "-" at 1 should remove the item or stop at 1).',
      actual: 'Quantity can drop to 0 or negative numbers, making the cart total negative!',
      qaLesson: 'Boundary Value Analysis (0, -1, max+1) quickly uncovers missing lower/upper bounds.'
    },
    {
      id: 'med-coupon-case',
      level: 'medium',
      title: 'Promo Code Is Case-Sensitive ("save20" Fails)',
      category: 'Cart / Logic',
      severity: 'Medium',
      hint: 'Try applying the promo code "save20" in lowercase instead of "SAVE20".',
      expected: 'Promo codes should be case-insensitive (both "save20" and "SAVE20" should work).',
      actual: '"save20" is rejected as "Invalid promo code".',
      qaLesson: 'Test user-entered codes with lowercase, uppercase, and leading/trailing whitespace.'
    },
    {
      id: 'med-coupon-stack',
      level: 'medium',
      title: 'Promo Code Stacks Infinitely on Repeated Clicks',
      category: 'Cart / Logic',
      severity: 'Critical',
      hint: 'Enter "SAVE20" in the cart and click "Apply" 3 or 4 times in a row.',
      expected: 'Applying the same promo code again should replace/keep a single 20% discount.',
      actual: 'Each click adds another 20% discount on top of the previous discount!',
      qaLesson: 'Test idempotency: clicking "Apply" or "Save" multiple times should not duplicate side effects.'
    },
    {
      id: 'med-filter-desync',
      level: 'medium',
      title: 'Search Ignores Active Category Filter',
      category: 'Search / State',
      severity: 'Medium',
      hint: 'Click the "Audio" category pill, then type "Stand" or "Lamp" into the search bar.',
      expected: 'Search should filter within the active "Audio" category only.',
      actual: 'Searching resets/ignores the category filter and returns products from other categories while "Audio" still looks selected.',
      qaLesson: 'Test combinations of filters (Category + Search + Price + Sort) to catch state desynchronization.'
    },
    {
      id: 'med-stale-badge',
      level: 'medium',
      title: 'Header Cart Badge Stays Stale After "Clear Cart"',
      category: 'State Sync',
      severity: 'Medium',
      hint: 'Add 2 items to your cart, open the Cart drawer, and click "Clear Cart". Look at the header Cart badge.',
      expected: 'Header cart badge should immediately reset to 0.',
      actual: 'Cart drawer empties, but the header badge still shows the old count.',
      qaLesson: 'Verify that shared UI state (badges, counters, totals) stays synchronized across all components.'
    },
    {
      id: 'med-html-injection',
      level: 'medium',
      title: 'Reflected & Stored XSS in Search, URL, and Reviews',
      category: 'Security / XSS',
      severity: 'Critical',
      hint: 'Try searching or posting a review with <img src=x onerror=alert("XSS")> or <script>alert("hi")</script>, or visit /<script>alert("hi")</script>.',
      expected: 'User input in URLs, search queries, and reviews should be HTML-escaped.',
      actual: 'Payloads are injected via createContextualFragment / reflected HTML and execute JavaScript.',
      qaLesson: 'Always encode untrusted input on output and never use innerHTML or createContextualFragment with user data.'
    },
    {
      id: 'med-stock-bypass',
      level: 'medium',
      title: 'Quick View Stock Limit Bypassed via Direct Input',
      category: 'Validation / Boundary',
      severity: 'High',
      hint: 'Open a low-stock product (e.g., "Only 3 left"), notice "+" stops at 3, then type "10" directly into the quantity box.',
      expected: 'Quantity should be clamped or rejected if it exceeds available stock.',
      actual: 'Typing 10 lets you add 10 units of a product with only 3 in stock.',
      qaLesson: 'Never rely only on button disabling—also validate direct keyboard input and form submission.'
    }
  ],

  hard: [
    {
      id: 'hard-float-precision',
      level: 'hard',
      title: 'IEEE-754 Floating-Point Precision Leak in Cart',
      category: 'Cart / Math',
      severity: 'Medium',
      hint: 'Add items with .99 prices (e.g., 3x $19.99 or mix items with SAVE20) and inspect the exact digits in Subtotal/Discount/Total.',
      expected: 'Currency values should always be rounded to 2 decimal places (e.g., $59.97).',
      actual: 'Raw floating-point artifacts like $59.970000000000006 appear in the summary.',
      qaLesson: 'Financial calculations in JS should use integer cents or proper rounding before display.'
    },
    {
      id: 'hard-search-race',
      level: 'hard',
      title: 'Async Search Race Condition on Fast Typing',
      category: 'Async / Race',
      severity: 'High',
      hint: 'Type "a" then quickly type "udio" (to make "audio") or type "hub" then clear quickly. Watch what results settle after ~500ms.',
      expected: 'Only the latest search query results should be displayed.',
      actual: 'Slower earlier queries resolve after faster newer queries and overwrite the product grid with stale results.',
      qaLesson: 'Test rapid input in async search/autocomplete to catch out-of-order response race conditions.'
    },
    {
      id: 'hard-double-submit',
      level: 'hard',
      title: 'Double-Click on "Place Order" Creates Duplicate Orders',
      category: 'Async / Checkout',
      severity: 'Critical',
      hint: 'Fill out Checkout validly and double-click "Place Order" rapidly. Then check Orders in the top nav.',
      expected: 'Button should disable while submitting so only one order is created.',
      actual: 'Two identical orders are created and appear in Order History.',
      qaLesson: 'Always test rapid double-clicks on payment and form-submit buttons.'
    },
    {
      id: 'hard-silent-fail',
      level: 'hard',
      title: 'Silent 500 API Failure When ZIP Ends in "00"',
      category: 'Async / Error Handling',
      severity: 'Critical',
      hint: 'In Checkout, enter a ZIP code ending in "00" (like "90200") and submit. Check both the UI and DevTools Console.',
      expected: 'A clear error message should inform the user that checkout failed and keep the modal open.',
      actual: 'An unhandled Promise rejection is logged to Console, and the button hangs or fails silently with no user feedback.',
      qaLesson: 'Always keep DevTools Console open during QA and test failure paths, not just happy paths.'
    },
    {
      id: 'hard-off-by-one',
      level: 'hard',
      title: 'Off-by-One Pagination Duplicates Item #4 on Page 2',
      category: 'Logic / Pagination',
      severity: 'Medium',
      hint: 'Look at the 4th product on Page 1, then click "Next" to view Page 2.',
      expected: 'Page 1 shows items 1–4; Page 2 shows items 5–8.',
      actual: 'Page 2 starts at index 3 instead of 4, duplicating the 4th product and shifting/omitting the last.',
      qaLesson: 'Verify pagination boundaries (last item of page N vs first item of page N+1).'
    },
    {
      id: 'hard-stale-variant',
      level: 'hard',
      title: 'Selected Color Variant Leaks Across Quick-View Modals',
      category: 'State / Closure',
      severity: 'Medium',
      hint: 'Open Product A, select its 2nd color variant, close modal, open Product B, and click "Add to Cart" without clicking a color.',
      expected: 'Product B should default to its own first color variant.',
      actual: 'Product B inherits the stale color string from Product A!',
      qaLesson: 'Test opening, modifying, closing, and reopening modals with different items to catch stale state.'
    },
    {
      id: 'hard-a11y-trap',
      level: 'hard',
      title: 'Modal Breaks Keyboard Escape & Focus Management',
      category: 'Accessibility',
      severity: 'High',
      hint: 'Open Product Quick View or Checkout and press Escape, or press Tab repeatedly.',
      expected: 'Pressing Escape should close the modal, and Tab should stay trapped inside the modal.',
      actual: 'Escape does nothing and Tab moves focus into elements behind the modal backdrop.',
      qaLesson: 'Test keyboard-only navigation (Tab, Shift+Tab, Enter, Escape) on every modal and drawer.'
    },
    {
      id: 'hard-console-leak',
      level: 'hard',
      title: 'Duplicate Listeners & Console Error on Quick-View Close',
      category: 'Console / Memory',
      severity: 'High',
      hint: 'Open and close Product Quick View 3 times, then click "Add to Cart" once (and watch DevTools Console).',
      expected: 'Closing Quick View should leave zero console errors, and clicking Add to Cart should add 1x quantity.',
      actual: 'Closing logs a TypeError in Console, and each open attaches another listener—adding 3x quantity on one click!',
      qaLesson: 'Watch DevTools Console for uncaught errors and test repeated open/close cycles for listener leaks.'
    }
  ]
};

window.LEVEL_META = {
  easy: {
    label: 'Easy',
    desc: 'Level 1: Surface UI, validation & basic math bugs'
  },
  medium: {
    label: 'Medium',
    desc: 'Level 2: Logic, state sync, sorting & boundary bugs'
  },
  hard: {
    label: 'Hard',
    desc: 'Level 3: Async race conditions, precision, console & a11y bugs'
  }
};
