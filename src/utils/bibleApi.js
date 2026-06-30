const bibleCache = {};

export const fetchVerse = async (ref, translation = "web") => {
  const key = `${ref}__${translation}`;
  if (bibleCache[key]) return bibleCache[key];
  try {
    const r = await fetch(`https://bible-api.com/${encodeURIComponent(ref)}?translation=${translation}`);
    const d = await r.json();
    const result = { text: d.text?.trim(), ref: d.reference };
    bibleCache[key] = result;
    return result;
  } catch { return null; }
};
