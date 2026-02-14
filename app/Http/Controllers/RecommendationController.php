<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use GuzzleHttp\Client;

class RecommendationController extends Controller
{
    protected $modelUrl;

    public function __construct()
    {
        // Pastikan URL FastAPI sesuai
        $this->modelUrl = env('PYTHON_MODEL_URL', 'http://127.0.0.1:8001');
    }

    public function index()
    {
        return view('welcome', [
            'recommendations' => [],
            'query' => '',
            'error' => ''
        ]);
    }

    public function recommend(Request $request)
    {
        $request->validate(['query' => 'required|string|min:1']);
        $query = $request->input('query');
        $topN = (int) $request->input('top_n', 5);

        $client = new \GuzzleHttp\Client();
        try {
            $res = $client->post($this->modelUrl . '/recommend', [
                'json' => ['query' => $query, 'top_n' => $topN],
                'timeout' => 10
            ]);
            $body = json_decode($res->getBody()->getContents(), true);
            $learning_path = $body['learning_path'] ?? [];
            return response()->json(['learning_path' => $learning_path, 'query' => $query]);
        } catch (\Exception $e) {
            $error = $e->getMessage();
            return response()->json(['error' => $error, 'query' => $query], 500);
        }
    }

}
