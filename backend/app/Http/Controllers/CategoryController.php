<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;


class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::query()
            ->orderBy("name")
            ->get();

        return CategoryResource::collection($categories);
    }

    public function productsInCategory(Request $request, string $slug)
    {
        $validated = $request->validate([
            "page" => ["sometimes", "integer", "min:1"],
            "limit" => ["sometimes", "integer", "min:1", "max:50"],
        ]);

        $category = Category::where("slug", $slug)->firstOrFail();

        $category = Category::where("slug", $slug)->firstOrFail();

        $page = $validated["page"] ?? 1;
        $limit = $validated["limit"] ?? 10;

        $products = $category->products()
            ->with("category")
            ->where("stock", ">", 0)
            ->paginate($limit, page: $page);

        return ProductResource::collection($products);
    }
}
