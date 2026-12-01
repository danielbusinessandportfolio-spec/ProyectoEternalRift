<?php

function getConnection() {

    $host = "localhost";
    $user = "u112719166_eternalrift";
    $password = "eternalrift970304A";
    $database = "u112719166_eternal_rift";

    $conn = new mysqli($host, $user, $password, $database);

    if ($conn->connect_error) {

        http_response_code(533);
        header("Content-Type: application/json");

        echo json_encode([
            "status" => "error",
            "message" => "DB connection failed",
            "details" => $conn->connect_error
        ]);
        exit;
    }

    return $conn;
}