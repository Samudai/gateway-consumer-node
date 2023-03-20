import { TaskStatus } from '../../projectController/utils/enums';
import { PluginType } from './enums';

/**
 * PropertyValue Type
 * @typedef {PropertyValue} PropertyValue
 *
 */
export type PropertyValue = {
    field: string;
    value: string;
};

/**
 * CreateNotionTaskParam Type
 * @typedef {CreateNotionTaskParam} CreateNotionTaskParam
 *
 */
export type CreateNotionTaskParam = {
    member_id: string;
    database_id: string;
    dao_id: string;
    project_id: string;
    // department: string;
    property: PropertyValue[];
    notion_property: string;
};

/**
 * NotionDatabase Type
 * @typedef {NotionDatabase} NotionDatabase
 *
 */
export type NotionDatabase = {
    id: string;
    name: string;
};

/**
 * Plugin Type
 * @typedef {Plugin} Plugin
 *
 */
export type Plugin = {
    pluginType: PluginType;
    connected: boolean;
    value?: string;
};
