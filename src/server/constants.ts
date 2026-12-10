// iOS-схемы, которые при разборе `applicationId` нужно подменять на другие.
// Например, `com.arena.app` даёт схему `arena`, но NA ожидает `aarena`.
export const IOS_APP_ID_ALIASES: Readonly<Record<string, string>> = {
    arena: 'aarena',
};
