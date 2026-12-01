<?php

error_reporting(E_ALL);
ini_set("display_errors", 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

// =====================================
// DEBUG LOG (ACTIVAR SI HAY PROBLEMAS)
// =====================================
$DEBUG = true;

function debug_log($data) {
    file_put_contents(
        __DIR__ . "/getStats_debug.log",
        date("Y-m-d H:i:s") . " " . json_encode($data) . PHP_EOL,
        FILE_APPEND
    );
}

// =====================================
// PRE-FLIGHT CORS
// =====================================
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// =====================================
// DB
// =====================================
require_once __DIR__ . "/../db.php";

$conn = getConnection();

if (!$conn) {
    debug_log(["error" => "DB connection failed"]);

    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "database_connection_failed"
    ]);
    exit;
}

// =====================================
// INPUT
// =====================================
$username = $_GET["username"] ?? "";

debug_log([
    "endpoint_hit" => "getStats.php",
    "raw_get" => $_GET,
    "username" => $username
]);

if ($username === "") {
    http_response_code(400);

    echo json_encode([
        "status" => "error",
        "message" => "Missing username"
    ]);

    exit;
}

// =====================================
// QUERY
// =====================================
$stmt = $conn->prepare("
    SELECT
        ps.games_played,
        ps.wins,
        ps.losses,
        ps.xp_level,
        ps.xp_reward,
        ps.character_name
    FROM users u
    INNER JOIN player_stats ps ON ps.user_id = u.id
    WHERE u.username = ?
    LIMIT 1
");

if (!$stmt) {
    debug_log(["error" => "prepare_failed"]);

    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "prepare_failed"
    ]);
    exit;
}

$stmt->bind_param("s", $username);

if (!$stmt->execute()) {
    debug_log(["error" => "query_failed", "username" => $username]);

    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "query_failed"
    ]);
    exit;
}

$stmt->bind_result(
    $gamesPlayed,
    $wins,
    $losses,
    $xpLevel,
    $xpReward,
    $characterName
);

// =====================================
// FETCH
// =====================================
if (!$stmt->fetch()) {
    debug_log(["not_found" => $username]);

    http_response_code(404);
    echo json_encode([
        "status" => "error",
        "message" => "User not found"
    ]);
    exit;
}

$stmt->close();

// =====================================
// CALCULATIONS
// =====================================
$gamesPlayed = (int)$gamesPlayed;
$wins = (int)$wins;
$losses = (int)$losses;
$xpLevel = (int)$xpLevel;
$xpReward = (int)$xpReward;

$winrate = $gamesPlayed > 0
    ? round(($wins / $gamesPlayed) * 100)
    : 0;

// =====================================
// RESPONSE
// =====================================
$response = [
    "status" => "ok",
    "data" => [
        "gamesPlayed" => $gamesPlayed,
        "wins" => $wins,
        "losses" => $losses,
        "winrate" => $winrate,
        "xpLevel" => $xpLevel,
        "xpReward" => $xpReward,
        "character" => $characterName ?: "Arcanist_X"
    ]
];

debug_log(["success" => $response]);

echo json_encode($response);

exit;