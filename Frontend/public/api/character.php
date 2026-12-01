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
    echo json_encode([
        "status" => "error",
        "message" => "db_connection_failed"
    ]);
    exit;
}

$method = $_SERVER["REQUEST_METHOD"];

/* =========================
   GET CHARACTER
========================= */
if ($method === "GET") {

    $username = $_GET["username"] ?? "";

    if ($username === "") {
        echo json_encode([
            "status" => "error",
            "message" => "missing_username"
        ]);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT ps.character_name
        FROM users u
        INNER JOIN player_stats ps ON ps.user_id = u.id
        WHERE u.username = ?
        LIMIT 1
    ");

    if (!$stmt) {
        echo json_encode([
            "status" => "error",
            "message" => "prepare_failed",
            "debug" => $conn->error
        ]);
        exit;
    }

    $stmt->bind_param("s", $username);

    if (!$stmt->execute()) {
        echo json_encode([
            "status" => "error",
            "message" => "execute_failed",
            "debug" => $stmt->error
        ]);
        exit;
    }

    $stmt->bind_result($character);

    if ($stmt->fetch()) {
        echo json_encode([
            "status" => "ok",
            "character" => $character ?? "Arcanist_X"
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "not_found"
        ]);
    }

    $stmt->close();
    exit;
}

/* =========================
   POST CHARACTER
========================= */
if ($method === "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $username = $data["username"] ?? "";
    $character = $data["character"] ?? "";

    if ($username === "" || $character === "") {
        echo json_encode([
            "status" => "error",
            "message" => "missing_fields"
        ]);
        exit;
    }

    $stmt = $conn->prepare("
        UPDATE player_stats ps
        INNER JOIN users u ON u.id = ps.user_id
        SET ps.character_name = ?
        WHERE u.username = ?
    ");

    if (!$stmt) {
        echo json_encode([
            "status" => "error",
            "message" => "prepare_failed",
            "debug" => $conn->error
        ]);
        exit;
    }

    $stmt->bind_param("ss", $character, $username);

    if (!$stmt->execute()) {
        echo json_encode([
            "status" => "error",
            "message" => "execute_failed",
            "debug" => $stmt->error
        ]);
        exit;
    }

    $stmt->close();

    echo json_encode([
        "status" => "ok",
        "character" => $character
    ]);

    exit;
}

/* =========================
   INVALID METHOD
========================= */
echo json_encode([
    "status" => "error",
    "message" => "invalid_method"
]);