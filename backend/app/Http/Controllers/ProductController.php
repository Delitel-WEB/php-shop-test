<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Http\Resources\ProductResource;

class ProductController extends Controller
{
    public function index(Request $request)
    {

        $validated = $request->validate([
            "page"=> ["sometimes", "integer", "min:1"],
            "limit"=> ["sometimes", "integer", "min:1", "max:50"]
        ]);

        $page = $validated["page"] ?? 1;
        $limit = $validated["limit"] ?? 10;

        $products = Product::query()
            ->with("category")
            ->where("stock", ">", 0)
            ->paginate($limit, page: $page);
        return ProductResource::collection($products);
    }
}
