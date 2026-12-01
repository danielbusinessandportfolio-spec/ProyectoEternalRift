<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/../db.php";

header("Content-Type: application/json");

$conn = getConnection();

$action = $_GET["action"] ?? "";

/* =========================
   LOGIN
========================= */
if ($action === "login") {

    $username = $_POST["username"] ?? "";
    $password = $_POST["password"] ?? "";

    if ($username === "" || $password === "") {
        echo json_encode([
            "status" => "error",
            "message" => "Missing credentials"
        ]);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT
            u.id,
            u.username,
            u.password,
            ps.games_played,
            ps.wins,
            ps.losses,
            ps.xp_level,
            ps.xp_reward,
            ps.character_name
        FROM users u
        LEFT JOIN player_stats ps
            ON ps.user_id = u.id
        WHERE u.username = ?
    ");

    $stmt->bind_param("s", $username);
    $stmt->execute();

    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    if ($user && password_verify($password, $user["password"])) {

        echo json_encode([
            "status" => "ok",
            "user" => [
                "id" => (int)$user["id"],
                "username" => $user["username"],
                "character" => $user["character_name"] ?? "Arcanist_X",
                "gamesPlayed" => (int)($user["games_played"] ?? 0),
                "wins" => (int)($user["wins"] ?? 0),
                "losses" => (int)($user["losses"] ?? 0),
                "xpLevel" => (int)($user["xp_level"] ?? 1),
                "xpReward" => (int)($user["xp_reward"] ?? 0)
            ]
        ]);

    } else {

        echo json_encode([
            "status" => "error",
            "message" => "Invalid credentials"
        ]);
    }

    exit;
}

/* =========================
   REGISTER
========================= */
if ($action === "register") {

    $username = $_POST["username"] ?? "";
    $password = $_POST["password"] ?? "";

    if ($username === "" || $password === "") {
        echo json_encode([
            "status" => "error",
            "message" => "Missing credentials"
        ]);
        exit;
    }

    $check = $conn->prepare("
        SELECT id
        FROM users
        WHERE username = ?
    ");

    $check->bind_param("s", $username);
    $check->execute();

    $result = $check->get_result();

    if ($result->num_rows > 0) {
        echo json_encode([
            "status" => "error",
            "message" => "User already exists"
        ]);
        exit;
    }

    $hash = password_hash($password, PASSWORD_BCRYPT);

    $stmt = $conn->prepare("
        INSERT INTO users (username, password)
        VALUES (?, ?)
    ");

    $stmt->bind_param("ss", $username, $hash);

    if ($stmt->execute()) {

        $userId = $conn->insert_id;

        $stats = $conn->prepare("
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
            VALUES
            (
                ?,
                0,
                0,
                0,
                1,
                0,
                'Arcanist_X'
            )
        ");

        $stats->bind_param("i", $userId);
        $stats->execute();

        echo json_encode([
            "status" => "ok",
            "message" => "User created successfully",
            "user" => [
                "id" => $userId,
                "username" => $username,
                "character" => "Arcanist_X",
                "gamesPlayed" => 0,
                "wins" => 0,
                "losses" => 0,
                "xpLevel" => 1,
                "xpReward" => 0
            ]
        ]);

    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Database error"
        ]);
    }

    exit;
}

/* =========================
   INVALID ACTION
========================= */
echo json_encode([
    "status" => "error",
    "message" => "Invalid action"
]);

exit;