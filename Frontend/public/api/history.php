<?php

error_reporting(E_ALL);
ini_set('display_errors', 0);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

header("Content-Type: application/json");

require_once __DIR__ . "/../db.php";

try {

    $conn = getConnection();

    if (!$conn) {
        http_response_code(500);
        echo json_encode([
            "status" => "error",
            "message" => "db_connection_failed"
        ]);
        exit;
    }

    $username = $_GET["username"] ?? "";

    if ($username === "") {
        http_response_code(400);
        echo json_encode([
            "status" => "error",
            "message" => "empty_username"
        ]);
        exit;
    }

    // =========================
    // GET USER ID
    // =========================
    $stmt = $conn->prepare("
        SELECT id
        FROM users
        WHERE username = ?
        LIMIT 1
    ");

    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->bind_result($userId);

    $found = $stmt->fetch();
    $stmt->close();

    if (!$found || !$userId) {
        http_response_code(404);
        echo json_encode([
            "status" => "error",
            "message" => "user_not_found"
        ]);
        exit;
    }

    // =========================
    // GET MATCH HISTORY (FIXED)
    // =========================
    $stmt = $conn->prepare("
        SELECT 
            result,
            created_at,
            character_name,
            kills,
            deaths,
            assists
        FROM matches
        WHERE user_id = ?
        ORDER BY created_at DESC
        LIMIT 10
    ");

    $stmt->bind_param("i", $userId);
    $stmt->execute();
    $stmt->bind_result(
        $result,
        $createdAt,
        $character,
        $kills,
        $deaths,
        $assists
    );

    $history = [];

    while ($stmt->fetch()) {
        $history[] = [
            "result" => $result ?? "UNKNOWN",
            "created_at" => $createdAt,
            "queueType" => "Clasificatoria Solo/Duo",
            "character" => $character ?? "Arcanist_X",

            // ✅ KDA FIXED
            "kills" => $kills ?? 0,
            "deaths" => $deaths ?? 0,
            "assists" => $assists ?? 0
        ];
    }

    $stmt->close();

    echo json_encode([
        "status" => "ok",
        "history" => $history
    ]);

} catch (Throwable $e) {

    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "message" => "unexpected_error",
        "details" => $e->getMessage()
    ]);
}