import {Router} from "express";
import postController from "../controllers/post.controller.js";
import validate from "../middlewares/validation.middleware.js";
import {
    loginEqualsAuthor,
    ownerOrModerator,
    loadPostById,
    postOwner
} from "../middlewares/permission.Middleware.js";

const router = Router();

router.post('/post/:author', validate('createPost'), loginEqualsAuthor, postController.createPost);
router.get('/post/:id', postController.getPostById);
router.delete('/post/:id', loadPostById, ownerOrModerator, postController.deletePost);
router.patch('/post/:id', validate('updatePost'), loadPostById, postOwner, postController.updatePost);
router.patch('/post/:id/like', postController.addLike);
router.get('/posts/author/:author', postController.getPostsByAuthor);
router.patch('/post/:id/comment/:commenter', validate('addComment'), loginEqualsAuthor, postController.addComment);
router.get('/posts/tags', postController.getPostsByTags);
router.get('/posts/period', validate('dateFormat', 'query'), postController.getPostsByPeriod);

export default router;
