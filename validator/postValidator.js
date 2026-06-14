import { body } from 'express-validator'
import { validate } from '../middleware/validation'


export const createPostValidator = [
    body("title")
    .notEmpty()
    .withMessage("title is required"),

    body("desc")
    .isLength({ min: 10 })
    .withMessage("Content is too short"),
    validate
]
