// import express from 'express'
// import { UserController } from './user.controller'
// const router = express.Router();

// router.get('/', UserController.getAllFromDB);
// router.get('/:id', UserController.getUserById);
// router.post('/', UserController.createUser);

// export const userRouter = router;



import express from 'express';
import { UserController } from './user.controller';
// import { UserController } from './user.contoller';

const router = express.Router();

router.get(
    "/",
    UserController.getAllFromDB
)

router.get(
    "/:id",
    UserController.getUserById
)

router.post(
    "/",
    UserController.createUser
)

router.patch(
    "/:id",
    UserController.updateUser
)

router.delete(
    "/:id",
    UserController.deleteUser
)

export const userRouter = router;