<?php

namespace Modules\Account\App\Http\Controllers\Api;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use OpenApi\Spec as OA;

class AccountController
{
    #[OA\Operation\Get(
        path: '/account/account-api',
        tags: ['Account'],
        summary: 'Menampilkan daftar account',
        responses: [
            new OA\Response(
                response: 200,
                description: 'Berhasil mengambil data account'
            )
        ]
    )]
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => 'Berhasil mengambil data account',
            'data' => [
                [
                    'id' => 1,
                    'name' => 'Robert',
                    'email' => 'robert@example.com',
                    'role' => 'Admin',
                ],
                [
                    'id' => 2,
                    'name' => 'Steven',
                    'email' => 'steven@example.com',
                    'role' => 'User',
                ],
            ],
        ]);
    }

    #[OA\Operation\Post(
        path: '/account/account-api',
        tags: ['Account'],
        summary: 'Menambahkan account',
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\MediaType(
                mediaType: 'application/json',
                schema: new OA\Schema(
                    type: 'object',
                    required: ['name', 'email', 'role'],
                    properties: [
                        new OA\Property(
                            property: 'name',
                            schema: new OA\Schema(
                                type: 'string',
                                example: 'Budi'
                            )
                        ),
                        new OA\Property(
                            property: 'email',
                            schema: new OA\Schema(
                                type: 'string',
                                format: 'email',
                                example: 'budi@example.com'
                            )
                        ),
                        new OA\Property(
                            property: 'role',
                            schema: new OA\Schema(
                                type: 'string',
                                example: 'User'
                            )
                        ),
                    ]
                )
            )
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: 'Account berhasil ditambahkan'
            ),
            new OA\Response(
                response: 422,
                description: 'Validasi gagal'
            )
        ]
    )]
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string'],
            'email' => ['required', 'email'],
            'role' => ['required', 'string'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Account berhasil ditambahkan',
            'data' => $validated,
        ], 201);
    }
}
