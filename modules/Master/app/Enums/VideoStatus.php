<?php

namespace Modules\Master\App\Enums;

enum VideoStatus: string
{
    case DRAFT = 'draft';
    case PUBLISHED = 'published';
    case ARCHIVED = 'archived';

     public function name(): string
    {
        return match ($this) {
            self::DRAFT => 'Draft',
            self::PUBLISHED => 'Dipublikasikan',
            self::ARCHIVED => 'Diarsipkan',
        };
    }

    public static function options(): array
    {
        return array_map(fn ($item) => [
            'name' => $item->name(),
            'value' => $item->value,
        ], self::cases());
    }
}