import { careers } from '../data/mockCareers.js';
import { skillRequirements } from '../data/skillRequirements.js';
import { Career } from '../models/Career.js';

/** Upserts every career (with its skill requirements, if any), so running the seed again is safe. */
export async function seedCareers() {
  const ops = careers.map(({ id, title, field, match, ...rest }) => ({
    updateOne: {
      filter: { careerId: id },
      update: {
        $set: {
          careerId: id,
          title,
          field,
          baseMatch: match ?? 60,
          data: { ...rest, skillRequirements: skillRequirements[id] || [] },
        },
      },
      upsert: true,
    },
  }));
  const result = await Career.bulkWrite(ops);
  return result.upsertedCount + result.modifiedCount;
}