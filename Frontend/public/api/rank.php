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

/* =========================
   SAFE DB CONNECTION
========================= */
try {
    $conn = getConnection();

    if (!$conn) {
        throw new Exception("DB connection returned null");
    }

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Database connection failed",
        "debug" => $e->getMessage()
    ]);
    exit;
}

// Populate demo users only on the ranking endpoint and discard the generator's
// HTML output so the endpoint keeps returning valid JSON.
$userCountResult = $conn->query("SELECT COUNT(*) AS total FROM users");
if ($userCountResult) {
    $userCount = $userCountResult->fetch_assoc();
    if ((int)($userCount["total"] ?? 0) === 0) {
        ob_start();
        try {
            require_once __DIR__ . "/generate_users.php";
        } finally {
            ob_end_clean();
        }
    }
}

$action = $_GET["action"] ?? "";

/* =========================
   TOP 10 RANKING
========================= */
if ($action === "top") {

    try {

        $stmt = $conn->prepare("
            SELECT 
                u.id,
                u.username,
                ps.wins,
                ps.losses,
                ps.games_played,
                ps.xp_level,
                ps.xp_reward,
                ps.character_name
            FROM users u
            INNER JOIN player_stats ps
                ON ps.user_id = u.id
            ORDER BY ps.wins DESC, ps.xp_level DESC, ps.xp_reward DESC
            LIMIT 10
        ");

        if (!$stmt) {
            throw new Exception("Prepare failed: " . $conn->error);
        }

        $stmt->execute();
        $result = $stmt->get_result();

        $ranking = [];
        $position = 1;

        while ($row = $result->fetch_assoc()) {
            $ranking[] = [
                "position" => $position++,
                "id" => (int)$row["id"],
                "username" => $row["username"],
                "character" => $row["character_name"] ?? "Arcanist_X",
                "wins" => (int)$row["wins"],
                "losses" => (int)$row["losses"],
                "gamesPlayed" => (int)$row["games_played"],
                "xpLevel" => (int)$row["xp_level"],
                "xpReward" => (int)$row["xp_reward"]
            ];
        }

        echo json_encode([
            "status" => "ok",
            "ranking" => $ranking
        ]);

        exit;

    } catch (Throwable $e) {

        http_response_code(500);
        echo json_encode([
            "status" => "error",
            "message" => "Ranking query failed",
            "debug" => $e->getMessage()
        ]);

        exit;
    }
}

/* =========================
   INVALID ACTION
========================= */
http_response_code(400);

echo json_encode([
    "status" => "error",
    "message" => "Invalid action"
]);

exit;
