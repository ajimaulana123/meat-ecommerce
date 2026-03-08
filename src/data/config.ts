/**
 * Data source configuration.
 * To switch from mock data to a real database,
 * change the dataSource to 'api' and set the apiBaseUrl.
 */
export const dataConfig = {
  dataSource: 'mock' as 'mock' | 'api',
  apiBaseUrl: '',
};
