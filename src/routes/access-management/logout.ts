import express from 'express';

const router = express.Router();

/**
 * @api {post} /logout Logout
 * @apiName Logout
 * @apiGroup AccessManagement
 * @apiVersion 1.0.0
 * @apiDescription Logout the user
 */
router.post('/api/member/logout', (req, res) => {
  res.clearCookie('jwt').status(200).send({});
});

export { router as logoutRouter };
