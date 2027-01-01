import diegoAvatar from "@/assets/diego-murray.jpg.asset.json";
import erolaAvatar from "@/assets/erola-grisham.jpg.asset.json";
import jamesAvatar from "@/assets/james-hunsberger.jpg.asset.json";
import jasonAvatar from "@/assets/jason-santos.jpg.asset.json";

export type TxCategory =
  "transfer" | "shopping" | "food" | "bills" | "salary" | "crypto" | "travel";

export interface Transaction {
  id: string;
  title: string;
  counterparty: string;
  amount: number; // negative = outflow
  date: string;
  category: TxCategory;
  status: "completed" | "pending" | "failed";
}

export interface Account {
  id: string;
  name: string;
  type: "Checking" | "Savings" | "Investment" | "Current";
  number: string;
  balance: number;
}

export interface Recipient {
  id: string;
  name: string;
  bank: string;
  account: string;
  initials: string;
  avatar?: string;
}

export interface Profile {
  fullName: string;
  username: string;
  email: string;
  country: string;
  currency: string;
  language: string;
  memberSince: string;
  tier: string;
  avatar?: string;
  dateOfBirth?: string;
  phone?: string;
  nationality?: string;
  state?: string;
  city?: string;
  gender?: string;
  occupation?: string;
  address?: string;
  surname?: string;
  middleName?: string;
  billingMessage?: string;
}

export interface CryptoHolding {
  symbol: string;
  name: string;
  amount: number;
  price: number;
  change: number;
  volume: number;
  marketCap: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface SpendingCategory {
  category: string;
  value: number;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

export const profile: Profile = {
  fullName: "William Moses",
  username: "williamm",
  email: "william.moses@bestcash.com",
  country: "United States",
  currency: "USD — US Dollar",
  language: "English",
  memberSince: "2021",
  tier: "Signature",
};

export const accountCredentials = {
  username: "williamm",
  password: "Mats0@1",
  transactionPin: "2236",
};

export const accounts: Account[] = [
  {
    id: "acc-1",
    name: "Everyday Checking",
    type: "Checking",
    number: "0000 1111",
    balance: 3047343.25,
  },
  {
    id: "acc-2",
    name: "Growth Savings",
    type: "Savings",
    number: "0000 2222",
    balance: 3047343.25,
  },
  {
    id: "acc-3",
    name: "Index Portfolio",
    type: "Investment",
    number: "0000 3333",
    balance: 1521504.96,
  },
];

export const initialTransactions: Transaction[] = [
  {
    id: "t1",
    title: "Salary — Northwind AB",
    counterparty: "Northwind AB",
    amount: 6200.0,
    date: "2026-08-01T09:12:00Z",
    category: "salary",
    status: "completed",
  },
  {
    id: "t2",
    title: "Grocery run",
    counterparty: "Hemköp",
    amount: -84.32,
    date: "2026-08-02T18:40:00Z",
    category: "food",
    status: "completed",
  },
  {
    id: "t3",
    title: "Transfer to Emma L.",
    counterparty: "Emma Lindqvist",
    amount: -450.0,
    date: "2026-08-03T11:05:00Z",
    category: "transfer",
    status: "completed",
  },
  {
    id: "t4",
    title: "Electricity bill",
    counterparty: "Vattenfall",
    amount: -132.9,
    date: "2026-08-03T08:00:00Z",
    category: "bills",
    status: "completed",
  },
  {
    id: "t5",
    title: "BTC purchase",
    counterparty: "BestCash Crypto",
    amount: -1000.0,
    date: "2026-08-04T14:22:00Z",
    category: "crypto",
    status: "completed",
  },
  {
    id: "t6",
    title: "Flight to Oslo",
    counterparty: "SAS",
    amount: -318.4,
    date: "2026-08-05T07:31:00Z",
    category: "travel",
    status: "pending",
  },
  {
    id: "t7",
    title: "Headphones",
    counterparty: "Elgiganten",
    amount: -229.99,
    date: "2026-08-06T16:10:00Z",
    category: "shopping",
    status: "completed",
  },
  {
    id: "t8",
    title: "Refund — Zalando",
    counterparty: "Zalando",
    amount: 74.5,
    date: "2026-08-06T19:45:00Z",
    category: "shopping",
    status: "completed",
  },
];

export const recipients: Recipient[] = [
  { id: "r1", name: "Emma Lindqvist", bank: "Nordea", account: "•••• 4821", initials: "EL" },
  { id: "r2", name: "Jonas Berg", bank: "SEB", account: "•••• 9074", initials: "JB" },
  { id: "r3", name: "Sara Holm", bank: "Swedbank", account: "•••• 3312", initials: "SH" },
  { id: "r4", name: "Studio Nord AB", bank: "Handelsbanken", account: "•••• 7765", initials: "SN" },
];

export const cards = [
  {
    id: "c1",
    label: "BestCash Classic",
    holder: "MATS JOHANSSON",
    number: "4827 9134 2608 7417",
    expiry: "04/28",
    network: "BestCash Pay",
    frozen: false,
    limit: 5000.0,
    spent: 1420.6,
    physical: true,
  },
  {
    id: "c2",
    label: "Virtual Shopping",
    holder: "MATS JOHANSSON",
    number: "5391 6048 2175 3086",
    expiry: "09/29",
    network: "BestCash Pay",
    frozen: false,
    limit: 1500.0,
    spent: 310.25,
    physical: false,
  },
];

export type Card = (typeof cards)[number];

export const cryptoHoldings = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    amount: 0.184,
    price: 61240.0,
    change: 2.4,
    volume: 28.4,
    marketCap: 1208,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    amount: 2.35,
    price: 3320.0,
    change: -1.1,
    volume: 14.7,
    marketCap: 398,
  },
  {
    symbol: "SOL",
    name: "Solana",
    amount: 18.4,
    price: 148.0,
    change: 4.8,
    volume: 3.1,
    marketCap: 68,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    amount: 1200,
    price: 1.0,
    change: 0.0,
    volume: 6.8,
    marketCap: 32,
  },
];

export type { CryptoHolding as CryptoHoldingRecord };

export const savingsGoals = [
  { id: "g1", name: "Emergency fund", target: 20000.0, saved: 14200.0 },
  { id: "g2", name: "Lofoten trip", target: 4000.0, saved: 1650.0 },
  { id: "g3", name: "New studio gear", target: 3000.0, saved: 2400.0 },
];

export type { SavingsGoal as SavingsGoalRecord };

export const spendingByCategory = [
  { category: "Food", value: 620.0 },
  { category: "Bills", value: 480.0 },
  { category: "Shopping", value: 910.0 },
  { category: "Travel", value: 340.0 },
  { category: "Other", value: 250.0 },
];

export type { SpendingCategory as SpendingCategoryRecord };

export const notifications = [
  {
    id: "n1",
    title: "Card payment approved",
    body: "Elgiganten · $229.99",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Salary received",
    body: "Northwind AB · $6,200.00",
    time: "1d ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Security tip",
    body: "Keep your account details secure and review every transaction carefully.",
    time: "3d ago",
    unread: false,
  },
];

export type { Notification as NotificationRecord };

export interface AccountRecord {
  credentials: {
    username: string;
    password: string;
    transactionPin: string;
  };
  profile: Profile;
  accounts: Account[];
  initialTransactions: Transaction[];
  cards: Card[];
  cryptoHoldings: CryptoHolding[];
  savingsGoals: SavingsGoal[];
  spendingByCategory: SpendingCategory[];
  notifications: Notification[];
  transactionHoldMessage?: string;
  supportContacts?: {
    whatsapp?: string;
    telegram?: string;
  };
}

export const accountRecords: AccountRecord[] = [
  {
    credentials: {
      username: "soniadembo23",
      password: "2000",
      transactionPin: "2000",
    },
    profile: {
      fullName: "William Moses Thomas",
      username: "soniadembo23",
      email: "soniademboacc@gmail.com",
      country: "USA",
      currency: "USD — US dollars",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "12/02/1950",
      phone: "+12105437173",
      state: "Kentucky",
      city: "Louisville",
      gender: "Male",
      occupation: "Construction management",
      address: "7310 Vaughn Mill Rd, Louisville, KY",
    },
    accounts: [
      {
        id: "william-checking",
        name: "Available balance",
        type: "Checking",
        number: "0000 1000",
        balance: 1000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "william-card",
        label: "BestCash Classic",
        holder: "WILLIAM MOSES THOMAS",
        number: "4827 9134 2608 7417",
        expiry: "09/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 1000,
        spent: 0,
        physical: true,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 1000,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "william-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "keanureeves22333",
      password: "Keanureeves@001",
      transactionPin: "1969",
    },
    profile: {
      fullName: "Keanu Charles Reeves",
      surname: "Reeves",
      middleName: "Charles",
      username: "keanureeves22333",
      email: "keanureevess22333@gmail.com",
      country: "Canada",
      currency: "CAD — Canadian Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "September 2, 1964",
      phone: "+44 73 5577 8598",
      state: "Ontario",
      city: "Toronto",
      gender: "Male",
      occupation: "Actor",
      address: "Canada, Ontario, Toronto",
      billingMessage: "For withdrawal PIN verification.",
    },
    supportContacts: {
      whatsapp: "+44 73 5577 8598",
      telegram: "+44 73 5577 8598",
    },
    accounts: [
      {
        id: "keanu-checking",
        name: "Available balance",
        type: "Checking",
        number: "0000 1969",
        balance: 1600000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "keanu-card",
        label: "BestCash Classic",
        holder: "KEANU CHARLES REEVES",
        number: "5299 1842 7310 6048",
        expiry: "09/31",
        network: "BestCash Pay",
        frozen: false,
        limit: 25000,
        spent: 0,
        physical: true,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "CAD",
        name: "Canadian Dollar",
        amount: 1600000,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "keanu-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use in English and Canadian dollars.",
        time: "Just now",
        unread: true,
      },
      {
        id: "keanu-n2",
        title: "Billing message",
        body: "For withdrawal PIN verification.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "curtisgordon",
      password: "287847",
      transactionPin: "2222",
    },
    profile: {
      fullName: "Curtis Christopher Gordon",
      surname: "Gordon",
      middleName: "Christopher",
      username: "curtisgordon",
      email: "curtis_gordon@yahoo.com",
      country: "United States",
      nationality: "Black American",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "November 5, 1956",
      phone: "805-291-7318",
      state: "California",
      city: "Lompoc",
      address: "1300 N L St. Apartment 102, Lompoc, CA 93436",
    },
    accounts: [
      {
        id: "curtis-investment",
        name: "Investment Account",
        type: "Investment",
        number: "0000 1003",
        balance: 1200525,
      },
    ],
    initialTransactions: [
      {
        id: "curtis-credit-anderson",
        title: "Credit from Anderson",
        counterparty: "Anderson",
        amount: 1200525,
        date: "2026-10-03T09:00:00Z",
        category: "transfer",
        status: "completed",
      },
    ],
    cards: [
      {
        id: "curtis-card",
        label: "BestCash Investment",
        holder: "CURTIS CHRISTOPHER GORDON",
        number: "4012 8888 8888 1881",
        expiry: "10/31",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: true,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 1200525,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "curtis-n1",
        title: "Account ready",
        body: "Your BestCash investment account is ready to use.",
        time: "Just now",
        unread: true,
      },
      {
        id: "curtis-n2",
        title: "Credit received",
        body: "$1,200,525.00 credited from Anderson on October 3, 2026.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "michaellarry",
      password: "82828687",
      transactionPin: "6262",
    },
    profile: {
      fullName: "Michael Larry",
      surname: "Larry",
      username: "michaellarry",
      email: "Micheal8282larry@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "December 20, 1960",
      phone: "+1 262 573 2918",
    },
    accounts: [
      {
        id: "michael-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 2828",
        balance: 700000,
      },
    ],
    initialTransactions: [
      {
        id: "michael-t1",
        title: "Payment received — MSC Mediterranean Shipping Company",
        counterparty: "MSC Mediterranean Shipping Company",
        amount: 170000,
        date: "2026-09-17T10:00:00Z",
        category: "transfer",
        status: "completed",
      },
    ],
    cards: [
      {
        id: "michael-card",
        label: "BestCash Classic",
        holder: "MICHAEL LARRY",
        number: "4242 4242 4242 4242",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 700000,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "michael-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "mrmrsorlando",
      password: "Ranlando",
      transactionPin: "1111",
    },
    profile: {
      fullName: "Mr & Mrs Orlando",
      surname: "Orlando",
      username: "mrmrsorlando",
      email: "mrmrsorlando@bestcash.demo",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "December 2, 1990",
      phone: "—",
    },
    accounts: [
      {
        id: "orlando-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 1111",
        balance: 3500000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "orlando-card",
        label: "BestCash Classic",
        holder: "MR & MRS ORLANDO",
        number: "4242 4242 4242 4242",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 3500000,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "orlando-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "beomseok",
      password: "Beom232",
      transactionPin: "3030",
    },
    profile: {
      fullName: "Beom Seok",
      surname: "Seok",
      username: "beomseok",
      email: "sbeom630@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "1980",
      phone: "+1 601 531 0325",
    },
    accounts: [
      {
        id: "beom-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 3030",
        balance: 13711900,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "beom-card",
        label: "BestCash Classic",
        holder: "BEOM SEOK",
        number: "4242 4242 4242 4242",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 13711900,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "beom-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "erolagrisham",
      password: "Grisham_Erola01",
      transactionPin: "1970",
    },
    profile: {
      fullName: "Erola Grisham",
      surname: "Grisham",
      username: "erolagrisham",
      email: "enterpiseeg@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "01/10/1970",
      phone: "Not provided",
      avatar: erolaAvatar.url,
    },
    accounts: [
      {
        id: "erola-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 1970",
        balance: 454840,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "erola-card",
        label: "BestCash Classic",
        holder: "EROLA GRISHAM",
        number: "4242 4242 4242 4242",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 454840,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "erola-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "diegomurray@1965",
      password: "Diego1965@",
      transactionPin: "1965",
    },
    profile: {
      fullName: "Diego José Murray",
      surname: "Murray",
      middleName: "José",
      username: "diegomurray@1965",
      email: "diegomurray.43@gmail.com",
      country: "USA",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "October 21, 1965",
      phone: "+1 (267) 901-3412",
      state: "California",
      city: "Los Angeles",
      gender: "Male",
      address: "550 Hanley Ave, Los Angeles, CA",
      avatar: diegoAvatar.url,
    },
    accounts: [
      {
        id: "diego-current",
        name: "Current Account",
        type: "Current",
        number: "0000 1965",
        balance: 837035,
      },
    ],
    initialTransactions: [
      {
        id: "diego-t1",
        title: "Payment received",
        counterparty: "Incoming transfer",
        amount: 8000,
        date: "2026-02-19T11:00:00Z",
        category: "transfer",
        status: "completed",
      },
      {
        id: "diego-t2",
        title: "Outgoing transfer",
        counterparty: "Pending transfer",
        amount: -12300,
        date: "2026-10-30T09:30:00Z",
        category: "transfer",
        status: "pending",
      },
      {
        id: "diego-t3",
        title: "Card payment",
        counterparty: "Hanley Hardware Co.",
        amount: -486.2,
        date: "2026-03-02T15:12:00Z",
        category: "shopping",
        status: "completed",
      },
      {
        id: "diego-t4",
        title: "Utility bill",
        counterparty: "LADWP",
        amount: -214.75,
        date: "2026-03-05T08:00:00Z",
        category: "bills",
        status: "completed",
      },
      {
        id: "diego-t5",
        title: "Restaurant",
        counterparty: "Grand Central Market",
        amount: -92.4,
        date: "2026-03-08T19:45:00Z",
        category: "food",
        status: "completed",
      },
    ],
    cards: [
      {
        id: "diego-card",
        label: "BestCash Classic",
        holder: "DIEGO JOSÉ MURRAY",
        number: "4242 4242 4242 4242",
        expiry: "10/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: true,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 837035,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "diego-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "jameslornehunsberger",
      password: "Tenacious",
      transactionPin: "1019",
    },
    profile: {
      fullName: "James Lorne Hunsberger",
      surname: "Hunsberger",
      middleName: "Lorne",
      username: "jameslornehunsberger",
      avatar: jamesAvatar.url,
      email: "hunsbergerjames829@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "July 4, 1960",
      phone: "+1 616 890 3016",
    },
    accounts: [
      {
        id: "james-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 1019",
        balance: 2500000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "james-card",
        label: "BestCash Classic",
        holder: "JAMES LORNE HUNSBERGER",
        number: "4242 4242 4242 4242",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 2500000,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "james-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "laciemay",
      password: "Lacie&Allen",
      transactionPin: "5711",
    },
    profile: {
      fullName: "Lacie May",
      username: "laciemay",
      email: "laciemayy436@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "August 19, 1992",
    },
    accounts: [
      {
        id: "lacie-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 5711",
        balance: 2000000,
      },
    ],
    initialTransactions: [
      {
        id: "lacie-t1",
        title: "Sample card purchase",
        counterparty: "Demo merchant",
        amount: -84.25,
        date: "2026-01-14T14:30:00Z",
        category: "shopping",
        status: "completed",
      },
      {
        id: "lacie-t2",
        title: "Sample utility payment",
        counterparty: "Demo utilities",
        amount: -142.6,
        date: "2026-02-16T10:05:00Z",
        category: "bills",
        status: "completed",
      },
      {
        id: "lacie-t3",
        title: "Sample incoming transfer",
        counterparty: "Demo transfer",
        amount: 1200,
        date: "2026-03-21T12:10:00Z",
        category: "transfer",
        status: "completed",
      },
    ],
    cards: [
      {
        id: "lacie-card",
        label: "BestCash Classic",
        holder: "LACIE MAY",
        number: "4242 4242 4242 4242",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [
      {
        symbol: "USD",
        name: "US Dollar",
        amount: 2000000,
        price: 1,
        change: 0,
        volume: 0,
        marketCap: 0,
      },
    ],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "lacie-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "jasonsantos",
      password: "Jason1970",
      transactionPin: "1970",
    },
    profile: {
      fullName: "Jason Santos",
      surname: "Santos",
      username: "jasonsantos",
      email: "jasonsantoscarloz@gmail.com",
      country: "Canada",
      currency: "CAD — Canadian Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "December 20, 1970",
      avatar: jasonAvatar.url,
    },
    accounts: [
      {
        id: "jason-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 1970",
        balance: 20000000,
      },
    ],
    initialTransactions: [
      {
        id: "jason-t1",
        title: "Failed bill payment — City Utilities",
        counterparty: "City Utilities",
        amount: -186.42,
        date: "2026-11-18T14:30:00Z",
        category: "bills",
        status: "failed",
      },
      {
        id: "jason-t2",
        title: "Failed transfer to Alex Morgan",
        counterparty: "Alex Morgan",
        amount: -2500,
        date: "2026-10-29T11:15:00Z",
        category: "transfer",
        status: "failed",
      },
      {
        id: "jason-t3",
        title: "Failed purchase — Lakeside Outfitters",
        counterparty: "Lakeside Outfitters",
        amount: -349.95,
        date: "2026-09-11T09:05:00Z",
        category: "shopping",
        status: "failed",
      },
    ],
    cards: [
      {
        id: "jason-card",
        label: "BestCash Classic",
        holder: "JASON SANTOS",
        number: "0000 0000 0000 1970",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "jason-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "timothyalanhurt5636",
      password: "Glory1212$",
      transactionPin: "0806",
    },
    profile: {
      fullName: "Timothy Alan Hurt",
      surname: "Hurt",
      middleName: "Alan",
      username: "timothyalanhurt5636",
      email: "Tim.hurt41@gmail.com",
      country: "USA",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "April 26, 1960",
      phone: "4058182056",
      state: "Oklahoma",
      city: "Oklahoma City",
      gender: "Male",
      occupation: "Cabinet maker",
      address: "2005 NW 14th St, Oklahoma City, Oklahoma 73106",
    },
    accounts: [
      {
        id: "timothy-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 0806",
        balance: 4500000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "timothy-card",
        label: "BestCash Classic",
        holder: "TIMOTHY ALAN HURT",
        number: "0000 0000 0000 0806",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "timothy-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "Walter200",
      password: "Walter123@",
      transactionPin: "4040",
    },
    profile: {
      fullName: "Dagoberto Walter",
      surname: "Walter",
      username: "Walter200",
      email: "dagobertowalter39@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      state: "Illinois",
      city: "Chicago",
      address: "1234 W Addison Street, Chicago, IL 60613, US",
    },
    accounts: [
      {
        id: "dagoberto-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 2000",
        balance: 10000000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "dagoberto-card",
        label: "BestCash Classic",
        holder: "DAGOBERTO WALTER",
        number: "0000 0000 0000 2000",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "dagoberto-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "Donaldedwin616@gmail.com",
      password: "404040",
      transactionPin: "000111",
    },
    profile: {
      fullName: "Kevin Micheal Costner",
      middleName: "Micheal",
      surname: "Costner",
      username: "Donaldedwin616@gmail.com",
      email: "Donaldedwin616@gmail.com",
      country: "United States",
      nationality: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "01/18/1955",
      phone: "+1 479 395 3182",
    },
    accounts: [
      {
        id: "kevin-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 0000",
        balance: 8358000,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "kevin-card",
        label: "BestCash Classic",
        holder: "KEVIN MICHEAL COSTNER",
        number: "5555 0000 0000 1001",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "kevin-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "Johneric8099",
      password: "John8099",
      transactionPin: "2121",
    },
    profile: {
      fullName: "John Eric",
      surname: "Eric",
      username: "Johneric8099",
      email: "johneric8099@gmail.com",
      country: "United States",
      nationality: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "1963",
      state: "Texas",
      city: "Manvel",
      address: "1234 Main St, Apt 101, Manvel, TX 77578",
    },
    accounts: [
      {
        id: "john-eric-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 8099",
        balance: 250403.15,
      },
    ],
    initialTransactions: [],
    cards: [
      {
        id: "john-eric-card",
        label: "BestCash Classic",
        holder: "JOHN ERIC",
        number: "5555 0000 0000 1002",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "john-eric-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "michaeljames9900000@gmail.com",
      password: "Michael5058",
      transactionPin: "5057",
    },
    profile: {
      fullName: "Michael Kev James",
      middleName: "Kev",
      surname: "James",
      username: "michaeljames9900000@gmail.com",
      email: "michaeljames9900000@gmail.com",
      country: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "06-10-1967",
      phone: "+15205534736",
    },
    accounts: [
      {
        id: "michael-james-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 0000",
        balance: 7_685_570,
      },
    ],
    initialTransactions: [
      {
        id: "michael-james-t1",
        title: "Credit — Cedar Grove Consulting",
        counterparty: "Cedar Grove Consulting",
        amount: 18_500,
        date: "2026-12-23T14:30:00Z",
        category: "transfer",
        status: "completed",
      },
      {
        id: "michael-james-t2",
        title: "Card payment — Market Square",
        counterparty: "Market Square",
        amount: -86.42,
        date: "2026-12-28T10:15:00Z",
        category: "shopping",
        status: "completed",
      },
      {
        id: "michael-james-t3",
        title: "Monthly utilities",
        counterparty: "City Utilities",
        amount: -214.36,
        date: "2026-12-20T08:00:00Z",
        category: "bills",
        status: "completed",
      },
      {
        id: "michael-james-t4",
        title: "Transfer to Jordan Lee",
        counterparty: "Jordan Lee",
        amount: -1_200,
        date: "2026-12-12T16:45:00Z",
        category: "transfer",
        status: "completed",
      },
      {
        id: "michael-james-t5",
        title: "Cashback reward",
        counterparty: "BestCash Rewards",
        amount: 125,
        date: "2026-12-08T12:00:00Z",
        category: "shopping",
        status: "completed",
      },
    ],
    transactionHoldMessage:
      "Your account is currently on hold and cannot process transactions. Contact support for assistance.",
    cards: [
      {
        id: "michael-james-card",
        label: "BestCash Classic",
        holder: "MICHAEL KEV JAMES",
        number: "5555 0000 0000 1003",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "michael-james-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
  {
    credentials: {
      username: "1Hond@",
      password: "NoTrust",
      transactionPin: "1130",
    },
    profile: {
      fullName: "Murphy Robert Jay",
      middleName: "Robert",
      surname: "Jay",
      username: "1Hond@",
      email: "Hondarider1@yahoo.com",
      country: "United States",
      nationality: "United States",
      currency: "USD — US Dollar",
      language: "English",
      memberSince: "2026",
      tier: "Signature",
      dateOfBirth: "08/26/1961",
      phone: "+1 (253) 307-5690",
      state: "Washington",
      city: "Belfair",
      address: "7051 NE NORTH SHORE RD BELFAIR WA 98528",
    },
    accounts: [
      {
        id: "murphy-checking",
        name: "Everyday Checking",
        type: "Checking",
        number: "0000 1130",
        balance: 3_000_000,
      },
    ],
    initialTransactions: [
      {
        id: "murphy-t1",
        title: "Credit — EVANS KATE ORGANIZATIONS",
        counterparty: "EVANS KATE ORGANIZATIONS",
        amount: 3_000_000,
        date: "2026-12-28T12:00:00Z",
        category: "transfer",
        status: "completed",
      },
    ],
    cards: [
      {
        id: "murphy-card",
        label: "BestCash Classic",
        holder: "MURPHY ROBERT JAY",
        number: "5555 0000 0000 1004",
        expiry: "12/30",
        network: "BestCash Pay",
        frozen: false,
        limit: 10000,
        spent: 0,
        physical: false,
      },
    ],
    cryptoHoldings: [],
    savingsGoals: [],
    spendingByCategory: [],
    notifications: [
      {
        id: "murphy-n1",
        title: "Account ready",
        body: "Your BestCash account is ready to use.",
        time: "Just now",
        unread: true,
      },
    ],
  },
];

function normalizeLoginIdentifier(identifier: string) {
  return identifier.trim().toLowerCase();
}

export function findAccountRecord(identifier?: string | null) {
  if (!identifier?.trim()) return undefined;

  const normalizedIdentifier = normalizeLoginIdentifier(identifier);
  return accountRecords.find((account) => {
    const usernameMatches =
      normalizeLoginIdentifier(account.credentials.username) === normalizedIdentifier ||
      normalizeLoginIdentifier(account.profile.username) === normalizedIdentifier;
    const emailMatches = normalizeLoginIdentifier(account.profile.email) === normalizedIdentifier;
    return usernameMatches || emailMatches;
  });
}

export function getAccountRecord(username?: string | null) {
  return findAccountRecord(username) ?? accountRecords[0]!;
}
