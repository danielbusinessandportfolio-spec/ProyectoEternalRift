// =========================================================
// LEVEL HELPERS
// =========================================================

/**
 * Returns the player level based on XP (level XP system)
 */
function getLevel(xp: number): number {
    if (xp >= 1500) return 4;
    if (xp >= 750) return 3;
    if (xp >= 250) return 2;
    return 1;
}

/**
 * Returns the reward tier based on XP (reward system)
 */
function getLevelReward(xp: number): number {
    if (xp >= 1500) return 4;
    if (xp >= 750) return 3;
    if (xp >= 250) return 2;
    return 1;
}

// =========================================================
// XP THRESHOLDS PER LEVEL
// =========================================================

/**
 * Returns XP required to reach next level
 */
function getNextLevelXp(level: number): number {
    switch (level) {
        case 1:
            return 250;
        case 2:
            return 750;
        case 3:
            return 1500;
        case 4:
            return 2000;
        default:
            return 0;
    }
}

/**
 * Returns XP required for next reward tier
 */
function getNextRewardXp(level: number): number {
    switch (level) {
        case 1:
            return 250;
        case 2:
            return 750;
        case 3:
            return 1500;
        case 4:
            return 2000;
        default:
            return 0;
    }
}

// =========================================================
// PLAYER STATS CALCULATION
// =========================================================
// =========================================================
// PLAYER STATS CALCULATION
// =========================================================
export async function getPlayerStats(xpLevel: number, xpReward: number) {
    const level = getLevel(xpLevel);
    const rewardLevel = getLevelReward(xpReward);

    const nextLevelXp = getNextLevelXp(level);
    const nextRewardXp = getNextRewardXp(rewardLevel);

    // =====================================================
    // LEVEL PROGRESS (0 - 100%)
    // =====================================================
    const prevLevelXp = getNextLevelXp(level - 1);

    const progressLevel =
        nextLevelXp > xpLevel
            ? Math.min(
                  100,
                  Math.max(
                      0,
                      ((xpLevel - prevLevelXp) /
                          (nextLevelXp - prevLevelXp)) *
                          100
                  )
              )
            : 0;

    // =====================================================
    // REWARD PROGRESS (0 - 100%)
    // =====================================================
    const prevRewardXp = getNextRewardXp(rewardLevel - 1);

    const progressReward =
        nextRewardXp > xpReward
            ? Math.min(
                  100,
                  Math.max(
                      0,
                      ((xpReward - prevRewardXp) /
                          (nextRewardXp - prevRewardXp)) *
                          100
                  )
              )
            : 0;

    return {
        level,
        rewardLevel,

        nextLevelXp,
        nextRewardXp,

        progressLevel,
        progressReward,
    };
}