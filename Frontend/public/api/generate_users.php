<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

header("Content-Type: application/json");

require_once __DIR__ . "/../db.php";

$conn = getConnection();

if (!$conn) {
    echo "Error de conexion";
    exit;
}

$usernames = [
    "ShadowWolf",
    "RavenX",
    "DarkHunter",
    "IronKnight",
    "StormMage",
    "VoidBlade",
    "FireFox",
    "NightCrow",
    "BloodReaper",
    "SilverArrow",
    "DragonFang",
    "GhostHunter",
    "ThunderStrike",
    "CrystalMage",
    "BlackKnight",
    "FrostWolf",
    "InfernoKing",
    "SteelGuardian",
    "NightAssassin",
    "StormRider"
];

$characters = [
    "Arcanist_X",
    "Void Knight",
    "Star Weaver"
];

foreach ($usernames as $username) {

    // =========================
    // CHECK USER EXISTS
    // =========================
    $check = $conn->prepare("
        SELECT id
        FROM users
        WHERE username = ?
        LIMIT 1
    ");

    if (!$check) continue;

    $check->bind_param("s", $username);
    $check->execute();

    $check->bind_result($existingId);
    $exists = $check->fetch();
    $check->close();

    if ($exists) continue;

    // =========================
    // CREATE USER
    // =========================
    $password = password_hash("bot_password", PASSWORD_BCRYPT);

    $insertUser = $conn->prepare("
        INSERT INTO users (username, password)
        VALUES (?, ?)
    ");

    if (!$insertUser) continue;

    $insertUser->bind_param("ss", $username, $password);
    $insertUser->execute();

    $userId = $conn->insert_id;
    $insertUser->close();

    // =========================
    // RANDOM STATS
    // =========================
    $gamesPlayed = rand(20, 300);
    $wins = rand(10, $gamesPlayed);
    $losses = $gamesPlayed - $wins;
    $xpLevel = rand(1, 50);
    $xpReward = rand(0, 99);

    $character = $characters[array_rand($characters)];

    // =========================
    // INSERT STATS (FIXED)
    // =========================
    $insertStats = $conn->prepare("
        INSERT INTO player_stats
        (
            user_id,
            games_played,
            wins,
            losses,
            xp_level,
            xp_reward,
            character_name
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ");

    if ($insertStats) {

        $insertStats->bind_param(
            "iiiiiss",
            $userId,
            $gamesPlayed,
            $wins,
            $losses,
            $xpLevel,
            $xpReward,
            $character
        );

        $insertStats->execute();
        $insertStats->close();
    }

    echo "Usuario creado: " . $username . " | Character: " . $character . "<br>";
}

echo "Proceso completado.";