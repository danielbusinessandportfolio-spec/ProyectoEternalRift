<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

/* =========================================================
   HEADERS
========================================================= */
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/../db.php";

$conn = getConnection();

/* =========================================================
   READ RAW INPUT
========================================================= */
$raw = file_get_contents("php://input");

if (!$raw) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "empty_body"
    ]);
    exit;
}

/* =========================================================
   DECODE JSON
========================================================= */
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "invalid_json"
    ]);
    exit;
}

/* =========================================================
   EXTRACT FIELDS
========================================================= */
$username  = trim($data["username"] ?? "");
$matchId   = $data["matchId"] ?? null;
$result    = $data["result"] ?? null;
$character = $data["character"] ?? null;

/* =========================================================
   VALIDATION
========================================================= */
if ($username === "") {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "missing_username"
    ]);
    exit;
}

if (!$matchId || !$result || !$character) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "missing_fields"
    ]);
    exit;
}

/* =========================================================
   GET USER ID
========================================================= */
$stmt = $conn->prepare("
    SELECT id
    FROM users
    WHERE username = ?
    LIMIT 1
");

$stmt->bind_param("s", $username);
$stmt->execute();
$stmt->bind_result($userId);
$stmt->fetch();
$stmt->close();

if (!$userId) {
    http_response_code(404);
    echo json_encode([
        "status" => "error",
        "message" => "user_not_found"
    ]);
    exit;
}

/* =========================================================
   GENERATE MATCH STATS
========================================================= */
$kills   = random_int(0, 20);
$deaths  = random_int(0, 15);
$assists = random_int(0, 25);

/* =========================================================
   INSERT MATCH
========================================================= */
$stmt = $conn->prepare("
    INSERT INTO matches (
        user_id,
        result,
        character_name,
        kills,
        deaths,
        assists
    )
    VALUES (?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "issiii",
    $userId,
    $result,
    $character,
    $kills,
    $deaths,
    $assists
);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "insert_failed",
        "sql_error" => $stmt->error
    ]);
    exit;
}

$stmt->close();

/* =========================================================
   SUCCESS RESPONSE
========================================================= */
echo json_encode([
    "status" => "ok",
    "message" => "match_saved",

    "kills" => $kills,
    "deaths" => $deaths,
    "assists" => $assists
]);

exit;