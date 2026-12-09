'use strict';

// The address of a standard clay's public page (/clays/<slug>), made from an
// explicit ASCII slug (for non-Latin names) or its name: "Laguna B-Mix 5" is
// laguna-b-mix-5. Every standard clay's slug is unique (clays_catalog_tests.ts).

/**
 * Turns a clay's name or explicit slug into a clean URL slug (`[a-z0-9-]+`).
 * @param {string} name
 * @returns {string}
 */
const claySlug = (name) =>
  String(name ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Resolves a clay record's public slug: its explicit `slug` field when set, else `claySlug(record.name)`.
 * @param {{ slug?: string | null; name?: string | null }} record
 * @returns {string}
 */
const slugOfClay = (record) => claySlug(record?.slug || record?.name || '');

/** Former slugs of renamed standard clays (for 301 redirects). */
const FORMER_CLAY_SLUGS = Object.freeze({});

/**
 * The current slug for a renamed clay's former one; null for any other.
 * @param {string} slug
 * @returns {string | null}
 */
const currentClaySlug = (slug) => (Object.hasOwn(FORMER_CLAY_SLUGS, slug) ? FORMER_CLAY_SLUGS[slug] : null);

module.exports = { claySlug, slugOfClay, FORMER_CLAY_SLUGS, currentClaySlug };
