<?php

function getConnection() {
    $localConfig = [];
    $localConfigPath = dirname(__DIR__) . "/db.local.php";

    if (is_file($localConfigPath)) {
        $loadedConfig = require $localConfigPath;
        if (is_array($loadedConfig)) {
            $localConfig = $loadedConfig;
        }
    }

    $readSetting = static function (string $environmentName, string $localName, string $default = "") use ($localConfig): string {
        $value = getenv($environmentName);
        if ($value !== false && $value !== "") {
            return $value;
        }

        $localValue = $localConfig[$localName] ?? $default;
        return is_scalar($localValue) ? (string)$localValue : $default;
    };

    $host = $readSetting("DB_HOST", "host");
    $user = $readSetting("DB_USER", "user");
    $password = $readSetting("DB_PASSWORD", "password");
    $database = $readSetting("DB_NAME", "database");
    $port = (int)$readSetting("DB_PORT", "port", "3306");

    header("Content-Type: application/json");
    if ($host === "" || $user === "" || $database === "" || $port < 1) {
        http_response_code(503);
        echo json_encode([
            "status" => "error",
            "message" => "database_configuration_missing"
        ]);
        exit;
    }

    mysqli_report(MYSQLI_REPORT_OFF);
    $conn = @new mysqli($host, $user, $password, $database, $port);

    if ($conn->connect_error) {
        error_log("Database connection failed: " . $conn->connect_error);
        http_response_code(503);
        echo json_encode([
            "status" => "error",
            "message" => "database_connection_failed"
        ]);
        exit;
    }

    $conn->set_charset("utf8mb4");
    return $conn;
}
