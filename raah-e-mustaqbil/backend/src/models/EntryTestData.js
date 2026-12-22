import mongoose from 'mongoose';

const dated = { value: String, evidence: String, sourceUrl: String };

const schema = new mongoose.Schema(
  {
    testKey: { type: String, required: true, unique: true },
    registrationOpens: dated,
    registrationCloses: dated,
    testDate: dated,
    fee: { value: Number, evidence: String, sourceUrl: String },
    fetchedAt: Date,
    attemptedAt: Date,
    lastError: String,
  },
  { timestamps: true }
);

export const EntryTestData = mongoose.models.EntryTestData || mongoose.model('EntryTestData', schema);
// Entry tests shown on the Entry Tests page. Check each official domain before launch.
export const ENTRY_TESTS = [
  { key: 'nat', name: 'NAT (National Aptitude Test)', usedBy: 'Admissions at universities that accept NAT', domain: 'nu.edu.pk' },
  { key: 'ecat', name: 'ECAT', usedBy: 'Engineering admissions in Punjab', domain: 'uet.edu.pk' },
  { key: 'net', name: 'NET (NUST Entry Test)', usedBy: 'NUST undergraduate admissions', domain: 'nust.edu.pk' },
  { key: 'gat', name: 'GAT General', usedBy: 'Postgraduate admissions', domain: 'nts.org.pk' },
];

export const ENTRY_TEST_KEYS = ENTRY_TESTS.map((t) => t.key);