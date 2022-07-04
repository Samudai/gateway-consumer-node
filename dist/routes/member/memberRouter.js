"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemberRouter = void 0;
const express_1 = __importDefault(require("express"));
const login_1 = require("../../controllers/memberController/login");
const member_1 = require("../../controllers/memberController/member");
const signup_1 = require("../../controllers/memberController/signup");
class MemberRouter {
    constructor(app) {
        this.memberRouter = () => {
            //Login
            this.router.post('/login', this.loginController.login);
            this.router.get('/login/nonce', this.loginController.getNonce);
            this.router.get('/logout', this.loginController.logout);
            //Signup
            this.router.post('/signup', this.signupController.signup);
            //Member
            this.router.get('/:memberId', this.memberController.getMemberById);
            this.router.get('/searchbywallet/:wallet_address', this.memberController.getMemberByWalletAddress);
            this.router.post('/update', this.memberController.updateMember);
            this.router.delete('/delete/:memberId', this.memberController.deleteMember);
            //Adding the router to the app
            this.app.use('/api/member', this.router);
        };
        this.app = app;
        this.router = express_1.default.Router();
        this.loginController = new login_1.LoginController();
        this.signupController = new signup_1.SignupController();
        this.memberController = new member_1.MemberController();
    }
}
exports.MemberRouter = MemberRouter;
