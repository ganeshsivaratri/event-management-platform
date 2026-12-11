/**
 * editorHelpers.ts — Small shared helpers for the event builder parts.
 * Every editor part (agenda, speakers, form fields, tickets) needs fresh
 * ids for new list items, and the page + tabs + preview all need the
 * same Tab type — so both live here instead of being copied per file.
 */

// The four builder tabs, in order.
export type Tab = "details" | "landing" | "form" | "tickets";

// Small helper for new list-item ids in the browser.
// (Random base-36 text; only needs to be unique within one event.)
export const uid = () => Math.random().toString(36).slice(2, 10);
