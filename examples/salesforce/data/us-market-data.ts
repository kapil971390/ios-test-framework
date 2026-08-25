// ─────────────────────────────────────────────
//  US Market Test Data
//  Test credentials, URLs, and market-specific data
// ─────────────────────────────────────────────

export const USMarketData = {
  // Test users for US market
  testUsers: {
    standardUser: {
      username: 'standard.user@salesforce.com',
      password: 'TestPass123!',
      role: 'Standard User',
    },
    adminUser: {
      username: 'admin.user@salesforce.com', 
      password: 'AdminPass123!',
      role: 'System Administrator',
    },
    salesUser: {
      username: 'sales.user@salesforce.com',
      password: 'SalesPass123!',
      role: 'Sales User',
    },
  },

  // URLs specific to US market
  urls: {
    login: 'https://login.salesforce.com',
    sandbox: 'https://test.salesforce.com',
    lightning: 'https://login.salesforce.com/lightning',
  },

  // Market-specific test data
  testData: {
    accounts: [
      { name: 'Acme Corp', type: 'Customer', industry: 'Technology' },
      { name: 'Global Industries', type: 'Prospect', industry: 'Manufacturing' },
    ],
    contacts: [
      { firstName: 'John', lastName: 'Smith', email: 'john.smith@acme.com' },
      { firstName: 'Jane', lastName: 'Doe', email: 'jane.doe@global.com' },
    ],
    opportunities: [
      { name: 'Q1 Software Deal', amount: 50000, stage: 'Prospecting' },
      { name: 'Enterprise License', amount: 100000, stage: 'Negotiation' },
    ],
  },

  // Validation messages in English
  messages: {
    loginError: 'Please check your username and password.',
    welcomeMessage: 'Welcome to Salesforce',
    logoutSuccess: 'You have been logged out',
  },
} as const;
