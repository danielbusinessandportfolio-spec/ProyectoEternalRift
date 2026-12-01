<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

date_default_timezone_set("UTC");

// =============================
// EVENTS BASE
// =============================
$allEvents = [
    ["event_number" => 1, "name" => "Doble Experiencia"],
    ["event_number" => 2, "name" => "Invasion del Vacio"],
    ["event_number" => 3, "name" => "Jefes Mundiales"],
    ["event_number" => 4, "name" => "Torneo PvP"],
    ["event_number" => 5, "name" => "Evento Legendario"]
];

$total = count($allEvents);

if ($total === 0) {
    echo json_encode([
        "status" => "error",
        "message" => "no_events_defined"
    ]);
    exit;
}

// =============================
// CYCLE BASE DATE
// =============================
$startDate = strtotime("2026-01-01");

// día actual real en timestamp
$now = time();

// días transcurridos reales
$daysPassed = floor(($now - $startDate) / 86400);

// índice del ciclo
$cycleIndex = $daysPassed % $total;

// =============================
// BUILD EVENTS (4 NEXT DAYS)
// =============================
$events = [];

for ($i = 0; $i < 4; $i++) {

    $index = ($cycleIndex + $i) % $total;

    // 🔥 clave: cada evento tiene su propia fecha
    $eventTimestamp = $startDate + (($daysPassed + $i) * 86400);
    $eventDate = date("Y-m-d", $eventTimestamp);

    $events[] = [
        "event_number" => $allEvents[$index]["event_number"],
        "name" => $allEvents[$index]["name"],
        "event_date" => $eventDate,
        "is_active" => ($i === 0)
    ];
}

// =============================
// RESPONSE
// =============================
echo json_encode([
    "status" => "ok",
    "active" => true,
    "cycle_day" => $cycleIndex + 1,
    "current_event" => $events[0],
    "events" => $events
]);

exit;