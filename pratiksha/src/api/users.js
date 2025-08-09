export async function fetchUsers() {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 300));

  // Mock dataset similar to the prompt table; dates are ISO strings in UTC.
  return [
    {
      id: 'u1',
      humanUser: 'Foo Bar1',
      createDate: '2020-10-01T00:00:00Z',
      passwordChangedDate: '2021-10-01T00:00:00Z',
      lastAccessDate: '2025-01-04T00:00:00Z',
      mfaEnabled: true,
    },
    {
      id: 'u2',
      humanUser: 'Foo1 Bar1',
      createDate: '2019-09-20T00:00:00Z',
      passwordChangedDate: '2019-09-22T00:00:00Z',
      lastAccessDate: '2025-02-08T00:00:00Z',
      mfaEnabled: false,
    },
    {
      id: 'u3',
      humanUser: 'Foo2 Bar2',
      createDate: '2022-02-03T00:00:00Z',
      passwordChangedDate: '2022-02-03T00:00:00Z',
      lastAccessDate: '2025-02-12T00:00:00Z',
      mfaEnabled: false,
    },
    {
      id: 'u4',
      humanUser: 'Foo3 Bar3',
      createDate: '2023-03-07T00:00:00Z',
      passwordChangedDate: '2023-03-10T00:00:00Z',
      lastAccessDate: '2022-01-03T00:00:00Z',
      mfaEnabled: true,
    },
    {
      id: 'u5',
      humanUser: 'Foo Bar4',
      createDate: '2018-04-08T00:00:00Z',
      passwordChangedDate: '2020-04-12T00:00:00Z',
      lastAccessDate: '2024-01-02T00:00:00Z',
      mfaEnabled: true,
    },
  ];
} 