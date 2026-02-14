<?php
require 'vendor/autoload.php';

use GuzzleHttp\Client;
use GuzzleHttp\Exception\RequestException;

$url = 'http://localhost:8001/recommend';
echo "Testing connection to: $url\n";

$client = new Client();

try {
    $response = $client->post($url, [
        'json' => ['query' => 'oop', 'top_n' => 5],
        'timeout' => 5
    ]);

    echo "Success! Status: " . $response->getStatusCode() . "\n";
    echo "Body: " . $response->getBody() . "\n";
} catch (RequestException $e) {
    echo "Error: " . $e->getMessage() . "\n";
    if ($e->hasResponse()) {
        echo "Response: " . $e->getResponse()->getBody() . "\n";
    }
} catch (\Exception $e) {
    echo "General Error: " . $e->getMessage() . "\n";
}
