// Entry tests shown on the Entry Tests page. Check each official domain before launch.
export const ENTRY_TESTS = [
  { key: 'nat', name: 'NAT (National Aptitude Test)', usedBy: 'Admissions at universities that accept NAT', domain: 'nu.edu.pk' },
  { key: 'ecat', name: 'ECAT', usedBy: 'Engineering admissions in Punjab', domain: 'uet.edu.pk' },
  { key: 'net', name: 'NET (NUST Entry Test)', usedBy: 'NUST undergraduate admissions', domain: 'nust.edu.pk' },
  { key: 'gat', name: 'GAT General', usedBy: 'Postgraduate admissions', domain: 'nts.org.pk' },
];

export const ENTRY_TEST_KEYS = ENTRY_TESTS.map((t) => t.key);

export const ENTRY_TEST_APPROXIMATIONS = {
  nat: {
    registrationOpens: 'Usually January–March',
    registrationCloses: 'Usually May–June',
    testDate: 'Usually June–July',
    fee: 3000,
  },
  ecat: {
    registrationOpens: 'Usually January–March',
    registrationCloses: 'Usually May–June',
    testDate: 'Usually June–July',
    fee: 4000,
  },
  net: {
    registrationOpens: 'Usually March–April',
    registrationCloses: 'Usually May',
    testDate: 'Usually June–July',
    fee: 6500,
  },
  gat: {
    registrationOpens: 'Usually January–March',
    registrationCloses: 'Usually March–May',
    testDate: 'Usually April–June',
    fee: 3000,
  },
};