import themesData from "./themesData.json";

export async function getThemes(): Promise<Record<string, any>> {
    return themesData as Record<string, any>;
}
