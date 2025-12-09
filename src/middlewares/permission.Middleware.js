import {ADMIN, MODERATOR} from "../config/constants.js";
import Post from "../models/post.model.js";

const ownerOrAdmin = async (req, res, next) => {
    if (req.principal.username === req.params.user || req.principal.roles.includes(ADMIN)) {
        return next();
    } else {
        return res.status(403).json({message: 'Forbidden'});
    }
};

const owner = async (req, res, next) => {
    if (req.principal.username === req.params.user) {
        return next();
    } else {
        return res.status(403).json({message: 'Forbidden'});
    }
};

const adminOnly = async (req, res, next) => {
    if (req.principal.roles.includes(ADMIN)) {
        return next();
    } else {
        return res.status(403).json({message: 'Forbidden'});
    }
};

const authenticatedOnly = async (req, res, next) => {
    if (req.principal) {
        return next();
    } else {
        return res.status(401).json({message: 'Unauthorized'});
    }
};

const loadPostById = async (req, res, next) => {
    const post = await Post.findById(req.params.id);
    if (!post) {
        return res.status(404).json({message: 'Post not found'});
    }
    req.post = post;
    return next();
};

const ownerOrModerator = async (req, res, next) => {
    const isOwner = req.post && req.post.author === req.principal.username;
    const isModerator = req.principal.roles.includes(MODERATOR);

    if (isOwner || isModerator) {
        return next();
    } else {
        return res.status(403).json({message: 'Forbidden'});
    }
};

const postOwner = async (req, res, next) => {
    if (req.post && req.post.author === req.principal.username) {
        return next();
    } else {
        return res.status(403).json({message: 'Forbidden'});
    }
};

const loginEqualsAuthor = async (req, res, next) => {
    const paramLogin = req.params.author ?? req.params.commenter;
    if (paramLogin && req.principal.username === paramLogin) {
        return next();
    } else {
        return res.status(403).json({message: 'Forbidden'});
    }
};

export default ownerOrAdmin;
export {
    owner,
    adminOnly,
    authenticatedOnly,
    ownerOrModerator,
    loginEqualsAuthor,
    loadPostById,
    postOwner
};
