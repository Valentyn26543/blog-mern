import { body } from "express-validator";

export const loginValidation = [
    body("email", "Неправильний формат пошти").isEmail(),
    body("password", "Пароль має бути мінімум 5 символів").isLength({ min: 5 }),
];

export const registerValidation = [
    body("email", "Неправильний формат пошти").isEmail(),
    body("password", "Пароль має бути імнімум 5 символів").isLength({ min: 5 }),
    body("fullName", "Вкажіть ім'я").isLength({ min: 3 }),
    body("avatarUrl", "Неправильне послання на аватарку").optional().isURL(),
];

export const postCreateValidation = [
    body("title", "Введіть заголовок статті").isLength({ min: 3 }).isString(),
    body("text", "Введіть текст статті").isLength({ min: 3 }).isString(),
    body("tegs", "Неправильний формат тегів (вкажіть масив)")
        .optional()
        .isString(),
    body("imageUrl", "Неправильне посилання на зображення")
        .optional()
        .isString(),
];
