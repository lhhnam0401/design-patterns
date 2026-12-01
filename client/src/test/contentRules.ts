/** Phrases that point readers at a page outside this site; articles must stand on their own. */
export const OUTSIDE_REFERENCES = [/\bthe page\b/i, /trang gốc/i, /refactoring\.guru/i]

/** Vietnamese letters with diacritics; Vietnamese prose without any is almost certainly untranslated. */
export const VIETNAMESE_LETTER = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i

export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length
