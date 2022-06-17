import express from 'express';

const router = express.Router();

router.post('/api/member/logout', (req, res) => {
  res.clearCookie('jwt').status(200).send({});
});

export { router as logoutRouter };
