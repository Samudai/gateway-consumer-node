"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAccessRoles = exports.mapRolesToUsers = void 0;
const axios_1 = __importDefault(require("axios"));
const mapRolesToUsers = (discordGuilds) => __awaiter(void 0, void 0, void 0, function* () {
    //const roles: Roles[]
    for (let i = 0; i < discordGuilds.length; i++) {
        const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/access/getaccess/members`, {
            roleIds: discordGuilds[i].roles,
        });
        discordGuilds[i].roles = result.data.data;
    }
    return discordGuilds;
});
exports.mapRolesToUsers = mapRolesToUsers;
const getAccessRoles = (memberDiscordId, guildId) => __awaiter(void 0, void 0, void 0, function* () {
    //1st fetch all roles for the user from service_discord
    const guildsForMember = yield axios_1.default.get(`${process.env.SERVICE_DISCORD}/discord/guildformember/${memberDiscordId}`);
    if (guildsForMember.data) {
        const currentGuild = guildsForMember.data.find((guild) => guild.guildId === guildId);
        if (currentGuild !== undefined) {
            const accessRoles = yield axios_1.default.post(`${process.env.SERVICE_AMS}/access/getaccess/members`, {
                roleIds: currentGuild.roles,
            });
            const adminAccessRole = accessRoles.data.data.find((role) => role.admin === true);
            if (adminAccessRole) {
                return { admin: true, view_access: true };
            }
            else {
                return { view_access: true };
            }
        }
        else {
            return { admin: false, view_access: false };
        }
    }
    else {
        return { admin: false, view_access: false };
    }
});
exports.getAccessRoles = getAccessRoles;
