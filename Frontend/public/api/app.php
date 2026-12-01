<?php

// ==========================
// DEBUG (TEMPORAL)
// ==========================
error_reporting(E_ALL);
ini_set("display_errors", 1);
ini_set("display_startup_errors", 1);

// ==========================
// HEADERS
// ==========================
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

// ==========================
// PRE-FLIGHT CORS
// ==========================
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// ==========================
// DB
// ==========================
require_once __DIR__ . "/../db.php";

$conn = getConnection();

if (!$conn) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "database_connection_failed"
    ]);
    exit;
}

// ==========================
// AUTO USERS
// ==========================
$result = $conn->query("SELECT COUNT(*) AS total FROM users");

if ($result) {
    $row = $result->fetch_assoc();

    if ((int)$row["total"] === 0) {
        require_once __DIR__ . "/generate_users.php";
    }
}

// ==========================
// ENDPOINT
// ==========================
$rawEndpoint = $_GET["endpoint"] ?? "";

$endpoint = strtolower(trim($rawEndpoint));
$endpoint = preg_replace('/[^a-z]/', '', $endpoint);

// ==========================
// ROUTER
// ==========================
switch ($endpoint) {

    case "auth":
        require_once __DIR__ . "/auth.php";
        exit;

    case "match":
        require_once __DIR__ . "/match.php";
        exit;

    case "setstats":
        require_once __DIR__ . "/setStats.php";
        exit;

    case "history":
        require_once __DIR__ . "/history.php";
        exit;

    case "rank":
        require_once __DIR__ . "/rank.php";
        exit;

    case "character":
        require_once __DIR__ . "/character.php";
        exit;

    case "getstats":
        require_once __DIR__ . "/getStats.php";
        exit;

    case "dailyevent":
        require_once __DIR__ . "/dailyevent.php";
        exit;

    default:
        http_response_code(404);
        echo json_encode([
            "status" => "error",
            "message" => "invalid_endpoint",
            "received_raw" => $rawEndpoint,
            "received_clean" => $endpoint
        ]);
        exit;
}