import { universities } from '../data/mockUniversities.js';
import { University } from '../models/University.js';
import { parseFee } from '../services/universityMatcher.js';

/** Upserts every university, so running the seed again is safe. */
export async function seedUniversities() {
  const ops = universities.map((u) => ({
    updateOne: {
      filter: { uniId: u.id },
      update: {
        $set: {
          uniId: u.id,
          shortName: u.shortName,
          name: u.name,
          city: u.city,
          province: u.province,
          type: u.type,
          field: u.field,
          tier: u.tier,
          fee: u.fee,
          feeAmount: parseFee(u.fee),
          blurb: u.blurb,
          baseMatch: u.match,
          aggregate: u.aggregate,
          previousMerit: u.previousMerit,
          deadline: u.deadline,
          programs: u.programs || [],
          entryTests: u.entryTests || [],
          highlights: u.highlights || [],
          requirements: u.requirements || [],
          admissionTimeline: u.admissionTimeline || [],
        },
      },
      upsert: true,
    },
  }));
  const result = await University.bulkWrite(ops);
  return result.upsertedCount + result.modifiedCount;
}