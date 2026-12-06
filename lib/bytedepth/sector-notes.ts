import type { environments } from './journey.ts';

export type SectorId = typeof environments[number]['id'];

export const SECTOR_NOTES = {
  launch: { topic: 'Deep-space radio', fact: 'NASA uses large dish antennas to pick up weak radio signals from distant spacecraft.', source: 'https://www.nasa.gov/directorates/somd/space-communications-navigation-program/what-is-the-deep-space-network/' },
  copper: { topic: 'Twisted pairs', fact: 'Twisting wires together helps reject electrical interference. Many Ethernet cables contain four twisted pairs.', source: 'https://www.cisco.com/c/en/us/support/docs/routers/10000-series-routers/46760-eth-cabling.html' },
  crystal: { topic: 'Quartz timing', fact: 'A quartz crystal vibrates at a steady frequency when driven by a circuit. A clock counts those vibrations to keep time.', source: 'https://www.britannica.com/technology/quartz-clock' },
  relay: { topic: 'Optical fiber', fact: 'Fiber-optic links carry data as pulses of light guided along thin strands of glass or plastic.', source: 'https://www.thefoa.org/tech/ref/basic/fiber.html' },
  orbit: { topic: 'Solar power in orbit', fact: 'Solar panels power many satellites in sunlight. Batteries keep them running when they pass through shadow.', source: 'https://www.nasa.gov/smallsat-institute/sst-soa/power-subsystems/' },
  archive: { topic: 'File integrity', fact: 'An archive can recalculate a file’s checksum and compare it with a saved value to detect changes over time.', source: 'https://ndsa.org/publications/levels-of-digital-preservation/' },
  core: { topic: 'Heat pipes', fact: 'Fluid inside a heat pipe evaporates at the hot end and condenses at the cool end, carrying heat away.', source: 'https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/' },
} satisfies Record<SectorId, { topic: string; fact: string; source: string }>;
