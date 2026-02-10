export const userData = {
  name: "Fraud Analyst",
  email: "analyst@bank.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  role: "Senior Fraud Investigator",
  department: "Fraud Operations"
};

export const accountsData = [
  {
    id: 1,
    type: "Checking Account",
    accountNumber: "****1234",
    balance: 12500.50,
    currency: "USD",
    transactions: 15
  },
  {
    id: 2,
    type: "Savings Account",
    accountNumber: "****5678",
    balance: 45200.75,
    currency: "USD",
    transactions: 8
  },
  {
    id: 3,
    type: "Credit Card",
    accountNumber: "****9012",
    balance: -1500.25,
    currency: "USD",
    transactions: 23
  }
];

export const transactionsData = [
  {
    id: 1,
    date: "2024-01-15",
    description: "Grocery Store",
    amount: -125.50,
    category: "Food",
    account: "Checking Account",
    status: "Completed"
  },
  {
    id: 2,
    date: "2024-01-14",
    description: "Salary Deposit",
    amount: 3500.00,
    category: "Income",
    account: "Checking Account",
    status: "Completed"
  },
  {
    id: 3,
    date: "2024-01-13",
    description: "Electricity Bill",
    amount: -89.75,
    category: "Utilities",
    account: "Checking Account",
    status: "Completed"
  },
  {
    id: 4,
    date: "2024-01-12",
    description: "Coffee Shop",
    amount: -4.50,
    category: "Food",
    account: "Credit Card",
    status: "Completed"
  },
  {
    id: 5,
    date: "2024-01-11",
    description: "Online Shopping",
    amount: -156.20,
    category: "Shopping",
    account: "Credit Card",
    status: "Pending"
  },
  {
    id: 6,
    date: "2024-01-10",
    description: "Gas Station",
    amount: -45.00,
    category: "Transportation",
    account: "Checking Account",
    status: "Completed"
  }
];

export const statisticsData = {
  totalIncome: 4500.00,
  totalExpenses: 2345.50,
  savingsRate: 48,
  monthlyGrowth: 12.5
};

export const fraudStatisticsData = {
  totalAnomalies: 142,
  newCasesToday: 38,
  highRiskCases: 23,
  averageResolutionTime: "2.4h",
  falsePositiveRate: "18.3%",
  investigationBacklog: 156
};

export const anomalyCasesData = [
  {
    id: 1,
    caseId: "FRAUD-2024-00142",
    customerId: "CUST-987654",
    customerName: "Jane Smith",
    riskScore: 92,
    status: "Active",
    createdAt: "2024-01-15 09:42:15",
    lastUpdated: "2024-01-15 10:30:22",
    pattern: "Velocity Spikes",
    severity: "High",
    transactionsCount: 12,
    totalAmount: "$18,450.00"
  },
  {
    id: 2,
    caseId: "FRAUD-2024-00141",
    customerId: "CUST-456123",
    customerName: "Mike Johnson",
    riskScore: 85,
    status: "Pending",
    createdAt: "2024-01-15 08:15:03",
    lastUpdated: "2024-01-15 08:15:03",
    pattern: "Impossible Travel",
    severity: "Critical",
    transactionsCount: 5,
    totalAmount: "$32,750.00"
  },
  {
    id: 3,
    caseId: "FRAUD-2024-00140",
    customerId: "CUST-789012",
    customerName: "Sarah Williams",
    riskScore: 76,
    status: "In Investigation",
    createdAt: "2024-01-14 16:30:45",
    lastUpdated: "2024-01-15 09:15:18",
    pattern: "Merchant Concentration",
    severity: "High",
    transactionsCount: 8,
    totalAmount: "$9,800.00"
  },
  {
    id: 4,
    caseId: "FRAUD-2024-00139",
    customerId: "CUST-345678",
    customerName: "David Brown",
    riskScore: 68,
    status: "Pending",
    createdAt: "2024-01-14 14:20:12",
    lastUpdated: "2024-01-14 14:20:12",
    pattern: "Mule Activity",
    severity: "Medium",
    transactionsCount: 23,
    totalAmount: "$45,200.00"
  }
];

export const transactionClustersData = [
  {
    id: 1,
    clusterId: "CLUSTER-001",
    merchantCategory: "Electronics",
    channel: "Online",
    velocity: "High",
    deviation: "245%",
    transactions: 15,
    totalAmount: "$28,750",
    beneficiaries: 3,
    riskLevel: "Critical"
  },
  {
    id: 2,
    clusterId: "CLUSTER-002",
    merchantCategory: "Money Transfer",
    channel: "Mobile",
    velocity: "Very High",
    deviation: "320%",
    transactions: 8,
    totalAmount: "$45,200",
    beneficiaries: 5,
    riskLevel: "Critical"
  },
  {
    id: 3,
    clusterId: "CLUSTER-003",
    merchantCategory: "Retail",
    channel: "POS",
    velocity: "Medium",
    deviation: "85%",
    transactions: 12,
    totalAmount: "$3,600",
    beneficiaries: 2,
    riskLevel: "Medium"
  }
];

export const timeBasedSpikesData = [
  {
    id: 1,
    period: "Hourly",
    timestamp: "09:00 AM",
    actual: 234,
    baseline: 89,
    deviation: "163%",
    severity: "High"
  },
  {
    id: 2,
    period: "Daily",
    timestamp: "Jan 15",
    actual: 1856,
    baseline: 1200,
    deviation: "54.7%",
    severity: "Medium"
  },
  {
    id: 3,
    period: "Intraday",
    timestamp: "14:00-15:00",
    actual: 456,
    baseline: 150,
    deviation: "204%",
    severity: "High"
  }
];

export const geographicAnomaliesData = [
  {
    id: 1,
    customerId: "CUST-456123",
    customerName: "Mike Johnson",
    countryFrom: "US",
    countryTo: "UK",
    timeDifference: "1.2h",
    transactionAmount: "$12,500",
    pattern: "Impossible Travel",
    riskScore: 95
  },
  {
    id: 2,
    customerId: "CUST-987654",
    customerName: "Jane Smith",
    countryFrom: "US",
    countryTo: "MX",
    timeDifference: "3.5h",
    transactionAmount: "$8,250",
    pattern: "High Risk Corridor",
    riskScore: 88
  },
  {
    id: 3,
    customerId: "CUST-234567",
    customerName: "Emily Davis",
    countryFrom: "CA",
    countryTo: "CN",
    timeDifference: "0.8h",
    transactionAmount: "$25,000",
    pattern: "Impossible Travel",
    riskScore: 98
  }
];

export const merchantPatternsData = [
  {
    id: 1,
    merchantName: "Global Tech Store",
    merchantId: "M-789456",
    firstSeen: "2024-01-15 09:00:00",
    category: "Electronics",
    previousCategory: "Retail",
    transactionsCount: 15,
    amount: "$38,500",
    pattern: "New Merchant",
    riskScore: 75
  },
  {
    id: 2,
    merchantName: "Quick Pay Transfer",
    merchantId: "M-123456",
    firstSeen: "2024-01-14 14:30:00",
    category: "Money Transfer",
    previousCategory: "Money Transfer",
    transactionsCount: 45,
    amount: "$125,400",
    pattern: "Merchant Concentration",
    riskScore: 89
  },
  {
    id: 3,
    merchantName: "Fashion Outlet",
    merchantId: "M-654321",
    firstSeen: "2024-01-13 08:15:00",
    category: "Retail",
    previousCategory: "Electronics",
    transactionsCount: 22,
    amount: "$18,300",
    pattern: "MCC Change",
    riskScore: 65
  }
];

export const auditLogData = [
  {
    id: 1,
    timestamp: "2024-01-15 10:30:22",
    user: "Analyst-001",
    action: "Case Assigned",
    caseId: "FRAUD-2024-00142",
    details: "Case assigned to Senior Investigator"
  },
  {
    id: 2,
    timestamp: "2024-01-15 09:45:18",
    user: "Analyst-002",
    action: "Case Escalated",
    caseId: "FRAUD-2024-00141",
    details: "Escalated to Fraud Manager due to critical risk"
  },
  {
    id: 3,
    timestamp: "2024-01-15 08:30:05",
    user: "System",
    action: "Case Created",
    caseId: "FRAUD-2024-00141",
    details: "Created by anomaly detection system"
  },
  {
    id: 4,
    timestamp: "2024-01-14 16:45:30",
    user: "Analyst-003",
    action: "Case In Progress",
    caseId: "FRAUD-2024-00140",
    details: "Started investigation process"
  }
];

export const recentActivityData = [
  {
    id: 1,
    type: "Account Login",
    description: "Successful login from new device",
    timestamp: "2024-01-15 10:30:22",
    status: "Success",
    location: "New York, NY"
  },
  {
    id: 2,
    type: "Transaction",
    description: "Large transfer to new beneficiary",
    timestamp: "2024-01-15 09:45:18",
    status: "Pending",
    location: "London, UK"
  },
  {
    id: 3,
    type: "Security Alert",
    description: "Multiple failed login attempts",
    timestamp: "2024-01-14 16:30:45",
    status: "Alert",
    location: "Unknown"
  }
];

export const timelineData = [
  {
    timestamp: "09:00",
    anomalies: 5,
    transactions: 120,
    highRiskCount: 2,
    events: [
      "System detected velocity spike in CLUSTER-001",
      "New merchant pattern identified (Global Tech Store)"
    ]
  },
  {
    timestamp: "09:30",
    anomalies: 8,
    transactions: 145,
    highRiskCount: 3,
    events: [
      "Impossible travel pattern detected for CUST-456123",
      "Merchant concentration spike in M-123456"
    ]
  },
  {
    timestamp: "10:00",
    anomalies: 12,
    transactions: 180,
    highRiskCount: 4,
    events: [
      "Case FRAUD-2024-00142 created",
      "System escalated FRAUD-2024-00141 to high risk"
    ]
  },
  {
    timestamp: "10:30",
    anomalies: 10,
    transactions: 165,
    highRiskCount: 3,
    events: [
      "Analyst-001 assigned to FRAUD-2024-00142",
      "Transaction cluster CLUSTER-002 resolved"
    ]
  },
  {
    timestamp: "11:00",
    anomalies: 15,
    transactions: 210,
    highRiskCount: 5,
    events: [
      "New mule activity detected in CUST-345678",
      "Cross-border burst in high risk corridor"
    ]
  }
];
