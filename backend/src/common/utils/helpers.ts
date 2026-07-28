import slugify from "slugify";

export async function createUniqueSlug(
    slugField: string,
    exists:(slug: string)=> Promise<boolean>
):Promise<string> {
    const baseSlug = slugify(slugField, {
        lower: true,
        strict: true,
        trim: true
    });
    let slug = baseSlug;
    let counter = 1;
    while (await exists(slug)) {
        slug = `${baseSlug}-${counter}`;
        counter += 1;
    }
    return slug;
}