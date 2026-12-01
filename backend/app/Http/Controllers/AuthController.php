<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            "name"=> ["required", "string", "max:255"],
            "email"=> ["required", "email", "max:255", "unique:users,email"],
            "password"=> ["required", "string", "min:8", "confirmed"]
        ]);

        $user = User::create([
            "name"=>$validated["name"],
            "email"=>$validated["email"],
            "password"=>$validated["password"]
        ]);

        Auth::login($user);
        $request->session()->regenerate();
        return response()->json(["status"=>"ok"], 201);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            "email"=> ["required", "email"],
            "password"=> ["required", "string"]
        ]);

        if (!Auth::attempt($credentials)){
            return response()->json(["detail"=>"Не авторизован!"], 401);
        }

        return response()->json(["status"=> "ok"], 200);
    }

    public function logout(Request $request)
    {
        Auth::logout();
			
        $request->session()->invalidate();
        $request->session()->regenerate();
        
        return response()->json([
            "status"=> "ok"
        ]);

    }
}
