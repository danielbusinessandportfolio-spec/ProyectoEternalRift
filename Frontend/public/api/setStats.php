<?php

error_reporting(E_ALL);
ini_set("display_errors", 0);
ini_set("log_errors", 1);
ini_set("error_log", __DIR__ . "/logs/php_errors.log");

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/../db.php";

try {

    $conn = getConnection();

    if (!$conn) {
        throw new Exception("db_connection_failed");
    }

    $input = json_decode(file_get_contents("php://input"), true);

    if (!is_array($input)) {
        throw new Exception("invalid_json");
    }

    $username = trim($input["username"] ?? "");
    $result   = strtoupper(trim($input["result"] ?? ""));
    $xpGained = (int)($input["expGained"] ?? 0);

    error_log("======================================");
    error_log("[SETSTATS]");
    error_log("USERNAME : " . $username);
    error_log("RESULT   : " . $result);
    error_log("XP       : " . $xpGained);

    if ($username === "") {
        throw new Exception("missing_username");
    }

    /* ==========================================
       GET PLAYER STATS
    ========================================== */

    $stmt = $conn->prepare("
        SELECT
            user_id,
            games_played,
            wins,
            losses,
            xp_level,
            xp_reward,
            character_name
        FROM player_stats
        WHERE user_id = (
            SELECT id
            FROM users
            WHERE username = ?
            LIMIT 1
        )
        LIMIT 1
    ");

    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows === 0) {
        $stmt->close();
        throw new Exception("user_not_found");
    }

    $stmt->bind_result(
        $userId,
        $gamesPlayed,
        $wins,
        $losses,
        $xpLevel,
        $xpReward,
        $characterName
    );

    $stmt->fetch();
    $stmt->close();

    error_log("CURRENT:");
    error_log("Games : " . $gamesPlayed);
    error_log("Wins  : " . $wins);
    error_log("Loss  : " . $losses);

    /* ==========================================
       GAME LOGIC
    ========================================== */

    $gamesPlayed++;

    if ($result === "WIN") {
        $wins++;
        error_log("MATCH TYPE = WIN");
    } else {
        $losses++;
        error_log("MATCH TYPE = LOSS");
    }

    $xpLevel += $xpGained;
    $xpReward += $xpGained;

    error_log("AFTER:");
    error_log("Games : " . $gamesPlayed);
    error_log("Wins  : " . $wins);
    error_log("Loss  : " . $losses);

    /* ==========================================
       UPDATE
    ========================================== */

    $update = $conn->prepare("
        UPDATE player_stats
        SET
            games_played = ?,
            wins = ?,
            losses = ?,
            xp_level = ?,
            xp_reward = ?
        WHERE user_id = ?
    ");

    $update->bind_param(
        "iiiiii",
        $gamesPlayed,
        $wins,
        $losses,
        $xpLevel,
        $xpReward,
        $userId
    );

    if (!$update->execute()) {
        throw new Exception($update->error);
    }

    error_log("AFFECTED ROWS : " . $update->affected_rows);

    $update->close();

    /* ==========================================
       VERIFY UPDATE
    ========================================== */

    $verify = $conn->prepare("
        SELECT
            games_played,
            wins,
            losses
        FROM player_stats
        WHERE user_id = ?
    ");

    $verify->bind_param("i", $userId);
    $verify->execute();
    $verify->bind_result($gp, $w, $l);
    $verify->fetch();
    $verify->close();

    error_log("DATABASE:");
    error_log("Games : " . $gp);
    error_log("Wins  : " . $w);
    error_log("Loss  : " . $l);
    error_log("======================================");

    $winrate = $gp > 0
        ? round(($w / $gp) * 100)
        : 0;

    echo json_encode([
        "status" => "ok",
        "data" => [
            "gamesPlayed" => $gp,
            "wins" => $w,
            "losses" => $l,
            "winrate" => $winrate,
            "xpLevel" => $xpLevel,
            "xpReward" => $xpReward,
            "character" => $characterName
        ]
    ]);

} catch (Throwable $e) {

    http_response_code(500);

    error_log($e);

    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}