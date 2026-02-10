import { 
  fraudStatisticsData, 
  anomalyCasesData, 
  transactionClustersData,
  timeBasedSpikesData,
  geographicAnomaliesData,
  merchantPatternsData,
  auditLogData,
  timelineData,
  userData,
  accountsData,
  transactionsData,
  statisticsData,
  recentActivityData
} from './mockData';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getFraudStatistics = async () => {
  await delay(500);
  return fraudStatisticsData;
};

export const getAnomalyCases = async () => {
  await delay(800);
  return anomalyCasesData;
};

export const getTransactionClusters = async () => {
  await delay(600);
  return transactionClustersData;
};

export const getTimeBasedSpikes = async () => {
  await delay(700);
  return timeBasedSpikesData;
};

export const getGeographicAnomalies = async () => {
  await delay(650);
  return geographicAnomaliesData;
};

export const getMerchantPatterns = async () => {
  await delay(550);
  return merchantPatternsData;
};

export const getAuditLog = async () => {
  await delay(400);
  return auditLogData;
};

export const getTimelineData = async () => {
  await delay(500);
  return timelineData;
};

export const updateCaseStatus = async (caseId, status) => {
  await delay(300);
  console.log(`Case ${caseId} updated to status: ${status}`);
  return { success: true };
};

export const escalateCase = async (caseId, reason) => {
  await delay(400);
  console.log(`Case ${caseId} escalated: ${reason}`);
  return { success: true };
};

export const addNoteToCase = async (caseId, note) => {
  await delay(250);
  console.log(`Note added to case ${caseId}: ${note}`);
  return { success: true };
};

export const getUserData = async () => {
  await delay(300);
  return userData;
};

export const getAccountsData = async () => {
  await delay(400);
  return accountsData;
};

export const getTransactionsData = async () => {
  await delay(500);
  return transactionsData;
};

export const getStatisticsData = async () => {
  await delay(450);
  return statisticsData;
};

export const getRecentActivityData = async () => {
  await delay(350);
  return recentActivityData;
};
