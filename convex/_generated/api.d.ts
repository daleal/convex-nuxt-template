/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as clerk_http from "../clerk/http.js";
import type * as clerk_internal from "../clerk/internal.js";
import type * as constants_clerk from "../constants/clerk.js";
import type * as constants_frontend from "../constants/frontend.js";
import type * as constants_utils from "../constants/utils.js";
import type * as http from "../http.js";
import type * as internal_users from "../internal/users.js";
import type * as migrations_000_example_migration_alterData from "../migrations/000_example_migration/alterData.js";
import type * as migrations_000_example_migration_importData from "../migrations/000_example_migration/importData.js";
import type * as migrations_index from "../migrations/index.js";
import type * as migrations_utils from "../migrations/utils.js";
import type * as users from "../users.js";
import type * as utils_auth from "../utils/auth.js";
import type * as utils_clerk from "../utils/clerk.js";
import type * as utils_errors from "../utils/errors.js";
import type * as utils_roles from "../utils/roles.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  "clerk/http": typeof clerk_http;
  "clerk/internal": typeof clerk_internal;
  "constants/clerk": typeof constants_clerk;
  "constants/frontend": typeof constants_frontend;
  "constants/utils": typeof constants_utils;
  http: typeof http;
  "internal/users": typeof internal_users;
  "migrations/000_example_migration/alterData": typeof migrations_000_example_migration_alterData;
  "migrations/000_example_migration/importData": typeof migrations_000_example_migration_importData;
  "migrations/index": typeof migrations_index;
  "migrations/utils": typeof migrations_utils;
  users: typeof users;
  "utils/auth": typeof utils_auth;
  "utils/clerk": typeof utils_clerk;
  "utils/errors": typeof utils_errors;
  "utils/roles": typeof utils_roles;
}>;
declare const fullApiWithMounts: typeof fullApi;

export declare const api: FilterApi<
  typeof fullApiWithMounts,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApiWithMounts,
  FunctionReference<any, "internal">
>;

export declare const components: {
  migrations: {
    lib: {
      cancel: FunctionReference<
        "mutation",
        "internal",
        { name: string },
        {
          batchSize?: number;
          cursor?: string | null;
          error?: string;
          isDone: boolean;
          latestEnd?: number;
          latestStart: number;
          name: string;
          next?: Array<string>;
          processed: number;
          state: "inProgress" | "success" | "failed" | "canceled" | "unknown";
        }
      >;
      cancelAll: FunctionReference<
        "mutation",
        "internal",
        { sinceTs?: number },
        Array<{
          batchSize?: number;
          cursor?: string | null;
          error?: string;
          isDone: boolean;
          latestEnd?: number;
          latestStart: number;
          name: string;
          next?: Array<string>;
          processed: number;
          state: "inProgress" | "success" | "failed" | "canceled" | "unknown";
        }>
      >;
      clearAll: FunctionReference<
        "mutation",
        "internal",
        { before?: number },
        null
      >;
      getStatus: FunctionReference<
        "query",
        "internal",
        { limit?: number; names?: Array<string> },
        Array<{
          batchSize?: number;
          cursor?: string | null;
          error?: string;
          isDone: boolean;
          latestEnd?: number;
          latestStart: number;
          name: string;
          next?: Array<string>;
          processed: number;
          state: "inProgress" | "success" | "failed" | "canceled" | "unknown";
        }>
      >;
      migrate: FunctionReference<
        "mutation",
        "internal",
        {
          batchSize?: number;
          cursor?: string | null;
          dryRun: boolean;
          fnHandle: string;
          name: string;
          next?: Array<{ fnHandle: string; name: string }>;
        },
        {
          batchSize?: number;
          cursor?: string | null;
          error?: string;
          isDone: boolean;
          latestEnd?: number;
          latestStart: number;
          name: string;
          next?: Array<string>;
          processed: number;
          state: "inProgress" | "success" | "failed" | "canceled" | "unknown";
        }
      >;
    };
  };
};
